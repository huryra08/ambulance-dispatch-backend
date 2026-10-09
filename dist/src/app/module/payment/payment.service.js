"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ejs_1 = __importDefault(require("ejs"));
const path_1 = __importDefault(require("path"));
const config_1 = __importDefault(require("../../config"));
const bkash_1 = require("../../lib/bkash");
const sslcommerz_1 = require("../../lib/sslcommerz");
const auditLog_1 = require("../../lib/auditLog");
const notify_1 = require("../../lib/notify");
const nodemailer_1 = require("../../lib/nodemailer");
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const pagination_1 = require("../../utils/pagination");
const getFullTrip = async (emergencyRequestId) => {
    const trip = await prisma_1.prisma.emergencyRequest.findUnique({
        where: { id: emergencyRequestId },
        include: { caller: true, payment: true },
    });
    if (!trip || trip.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Emergency request not found");
    }
    return trip;
};
const sendReceiptEmail = async (params) => {
    try {
        const templatePath = path_1.default.join(process.cwd(), "src/app/templates/payment-receipt.ejs");
        const html = await ejs_1.default.renderFile(templatePath, params);
        await nodemailer_1.transporter.sendMail({
            from: config_1.default.email_sender,
            to: params.email,
            subject: "Payment Received - Emergency Ambulance Dispatch",
            html,
        });
    }
    catch (error) {
        console.error("Failed to send payment receipt email:", error);
    }
};
const initiatePayment = async (user, payload) => {
    const trip = await getFullTrip(payload.emergencyRequestId);
    if (trip.callerId !== user.userId) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "You can only pay for your own trips");
    }
    if (trip.status !== "COMPLETED") {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, `Trip must be completed before payment. Current status: ${trip.status}`);
    }
    const payment = trip.payment ??
        (await prisma_1.prisma.payment.create({
            data: {
                emergencyRequestId: trip.id,
                merchantInvoiceNumber: trip.id,
                amount: trip.fareAmount ?? 500,
                gateway: payload.gateway,
                status: "PENDING",
            },
        }));
    if (payment.status === "PAID") {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "This trip has already been paid for");
    }
    await prisma_1.prisma.payment.update({
        where: { id: payment.id },
        data: { gateway: payload.gateway, status: "PENDING", failureReason: null },
    });
    const amount = Number(payment.amount);
    if (payload.gateway === "BKASH") {
        const result = await (0, bkash_1.createBkashPayment)({
            amount: amount.toFixed(2),
            merchantInvoiceNumber: payment.merchantInvoiceNumber,
            callbackURL: config_1.default.bkash_callback_url,
        });
        await prisma_1.prisma.payment.update({
            where: { id: payment.id },
            data: {
                bkashPaymentId: result.paymentID,
                gatewayInitResponse: result,
            },
        });
        return { gateway: "BKASH", bkashURL: result.bkashURL, paymentID: result.paymentID };
    }
    const result = await (0, sslcommerz_1.initSslCommerzPayment)({
        total_amount: amount,
        tran_id: payment.merchantInvoiceNumber,
        cus_name: trip.caller.name,
        cus_email: trip.caller.email,
        cus_phone: trip.caller.phone || "01700000000",
        cus_add1: trip.pickupAddress,
    });
    await prisma_1.prisma.payment.update({
        where: { id: payment.id },
        data: {
            sslTranId: payment.merchantInvoiceNumber,
            gatewayInitResponse: result,
        },
    });
    return { gateway: "SSLCOMMERZ", GatewayPageURL: result.GatewayPageURL };
};
const executeBkashPaymentFlow = async (payload) => {
    const payment = await prisma_1.prisma.payment.findUnique({
        where: { bkashPaymentId: payload.paymentID },
        include: { emergencyRequest: { include: { caller: true } } },
    });
    if (!payment) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Payment not found for this paymentID");
    }
    const result = await (0, bkash_1.executeBkashPayment)(payload.paymentID);
    if (result.statusCode !== "0000" || result.transactionStatus !== "Completed") {
        await prisma_1.prisma.payment.update({
            where: { id: payment.id },
            data: {
                status: "FAILED",
                failureReason: result.statusMessage || "bKash execution failed",
                gatewayVerifyResponse: result,
            },
        });
        throw new AppError_1.AppError(http_status_1.default.BAD_GATEWAY, result.statusMessage || "bKash payment failed");
    }
    const updated = await prisma_1.prisma.payment.update({
        where: { id: payment.id },
        data: {
            status: "PAID",
            bkashTrxId: result.trxID,
            paidAt: new Date(),
            payerName: payment.emergencyRequest.caller.name,
            payerEmail: payment.emergencyRequest.caller.email,
            payerPhone: payment.emergencyRequest.caller.phone,
            gatewayVerifyResponse: result,
        },
    });
    await (0, notify_1.createNotification)({
        userId: payment.emergencyRequest.callerId,
        type: "PAYMENT_RECEIVED",
        title: "Payment successful",
        message: `Payment of ${updated.amount} BDT via bKash was successful.`,
    });
    await sendReceiptEmail({
        email: payment.emergencyRequest.caller.email,
        name: payment.emergencyRequest.caller.name,
        amount: String(updated.amount),
        gateway: "bKash",
        requestId: payment.emergencyRequestId,
        trxId: result.trxID,
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: payment.emergencyRequest.callerId,
        action: "PAYMENT",
        entityType: "Payment",
        entityId: payment.id,
        message: `bKash payment completed (trxID: ${result.trxID})`,
    });
    return updated;
};
const handleBkashFailOrCancel = async (paymentID, status, reason) => {
    const payment = await prisma_1.prisma.payment.findUnique({
        where: { bkashPaymentId: paymentID },
    });
    if (!payment)
        return null;
    await prisma_1.prisma.payment.updateMany({
        where: { id: payment.id, status: { not: "PAID" } },
        data: { status, failureReason: reason },
    });
    return prisma_1.prisma.payment.findUnique({ where: { id: payment.id } });
};
const handleSslCommerzIpn = async (body) => {
    const { tran_id, val_id } = body;
    if (!tran_id || !val_id) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Missing tran_id or val_id from SSLCommerz");
    }
    const payment = await prisma_1.prisma.payment.findUnique({
        where: { merchantInvoiceNumber: tran_id },
        include: { emergencyRequest: { include: { caller: true } } },
    });
    if (!payment) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Payment not found for this transaction");
    }
    const validation = await (0, sslcommerz_1.validateSslCommerzPayment)(val_id);
    if (validation.status !== "VALID" && validation.status !== "VALIDATED") {
        await prisma_1.prisma.payment.update({
            where: { id: payment.id },
            data: {
                status: "FAILED",
                failureReason: "SSLCommerz validation failed",
                gatewayVerifyResponse: validation,
            },
        });
        throw new AppError_1.AppError(http_status_1.default.BAD_GATEWAY, "SSLCommerz transaction could not be validated");
    }
    const updated = await prisma_1.prisma.payment.update({
        where: { id: payment.id },
        data: {
            status: "PAID",
            sslValId: val_id,
            sslCardType: validation.card_type,
            sslBankTranId: validation.bank_tran_id,
            paidAt: new Date(),
            payerName: payment.emergencyRequest.caller.name,
            payerEmail: payment.emergencyRequest.caller.email,
            payerPhone: payment.emergencyRequest.caller.phone,
            gatewayVerifyResponse: validation,
        },
    });
    await (0, notify_1.createNotification)({
        userId: payment.emergencyRequest.callerId,
        type: "PAYMENT_RECEIVED",
        title: "Payment successful",
        message: `Payment of ${updated.amount} BDT via SSLCommerz was successful.`,
    });
    await sendReceiptEmail({
        email: payment.emergencyRequest.caller.email,
        name: payment.emergencyRequest.caller.name,
        amount: String(updated.amount),
        gateway: "SSLCommerz",
        requestId: payment.emergencyRequestId,
        trxId: validation.bank_tran_id || val_id,
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: payment.emergencyRequest.callerId,
        action: "PAYMENT",
        entityType: "Payment",
        entityId: payment.id,
        message: "SSLCommerz payment validated and completed",
    });
    return updated;
};
const handleSslCommerzFailOrCancel = async (tran_id, status) => {
    const payment = await prisma_1.prisma.payment.findUnique({ where: { merchantInvoiceNumber: tran_id } });
    if (!payment)
        return null;
    return prisma_1.prisma.payment.update({
        where: { id: payment.id },
        data: { status, failureReason: `SSLCommerz redirected with status=${status}` },
    });
};
const getMyPayments = async (user, query) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = {
        emergencyRequest: { callerId: user.userId },
    };
    const [payments, total] = await Promise.all([
        prisma_1.prisma.payment.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            include: { emergencyRequest: { select: { id: true, pickupAddress: true, status: true } } },
        }),
        prisma_1.prisma.payment.count({ where }),
    ]);
    return { data: payments, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getAllPayments = async (query) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = {};
    if (query.status)
        where.status = query.status;
    if (query.gateway)
        where.gateway = query.gateway;
    const [payments, total] = await Promise.all([
        prisma_1.prisma.payment.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            include: {
                emergencyRequest: {
                    select: { id: true, pickupAddress: true, status: true, caller: { select: { name: true, email: true } } },
                },
            },
        }),
        prisma_1.prisma.payment.count({ where }),
    ]);
    return { data: payments, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getSinglePayment = async (paymentId, user) => {
    const payment = await prisma_1.prisma.payment.findUnique({
        where: { id: paymentId },
        include: { emergencyRequest: { include: { caller: true } } },
    });
    if (!payment)
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Payment not found");
    if (user.role === "USER" && payment.emergencyRequest.callerId !== user.userId) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "You are not allowed to view this payment");
    }
    return payment;
};
exports.PaymentService = {
    initiatePayment,
    executeBkashPaymentFlow,
    handleBkashFailOrCancel,
    handleSslCommerzIpn,
    handleSslCommerzFailOrCancel,
    getMyPayments,
    getAllPayments,
    getSinglePayment,
};
//# sourceMappingURL=payment.service.js.map