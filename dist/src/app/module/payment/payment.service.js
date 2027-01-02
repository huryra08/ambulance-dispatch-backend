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
const client_1 = require("../../../../prisma/generated/prisma/client");
const node_crypto_1 = require("node:crypto");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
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
    if (trip.payment?.status === "PAID") {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "This trip has already been paid for");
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
const confirmCashPayment = async (driverUser, payload) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({
        where: { userId: driverUser.userId },
        select: { id: true, isDeleted: true },
    });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver profile not found");
    }
    const merchantInvoiceNumber = `CASH-${(0, node_crypto_1.randomUUID)()}`;
    const { payment, callerId } = await prisma_1.prisma.$transaction(async (tx) => {
        const request = await tx.emergencyRequest.findUnique({
            where: { id: payload.emergencyRequestId },
            select: {
                id: true,
                callerId: true,
                driverId: true,
                status: true,
                fareAmount: true,
                isDeleted: true,
            },
        });
        if (!request || request.isDeleted) {
            throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Emergency request not found");
        }
        if (request.driverId !== driver.id) {
            throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "You are not assigned to this request");
        }
        if (request.status !== "ARRIVED_AT_HOSPITAL" && request.status !== "COMPLETED") {
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, `Cash payment can only be confirmed when request status is ARRIVED_AT_HOSPITAL or COMPLETED. Current status: ${request.status}`);
        }
        if (request.fareAmount === null) {
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Request fare amount is not set");
        }
        const existingPayment = await tx.payment.findUnique({
            where: { emergencyRequestId: request.id },
            select: { id: true, status: true },
        });
        if (existingPayment?.status === "PAID") {
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "This trip has already been paid for");
        }
        const paymentData = {
            gateway: "CASH",
            status: "PAID",
            amount: request.fareAmount,
            merchantInvoiceNumber,
            paidAt: new Date(),
            bkashPaymentId: null,
            bkashTrxId: null,
            sslTranId: null,
            sslValId: null,
            sslCardType: null,
            sslBankTranId: null,
            gatewayInitResponse: client_1.Prisma.DbNull,
            gatewayVerifyResponse: client_1.Prisma.DbNull,
            failureReason: null,
        };
        if (existingPayment) {
            const update = await tx.payment.updateMany({
                where: { id: existingPayment.id, status: { not: "PAID" } },
                data: paymentData,
            });
            if (update.count === 0) {
                throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "This trip has already been paid for");
            }
            return {
                payment: await tx.payment.findUniqueOrThrow({
                    where: { id: existingPayment.id },
                }),
                callerId: request.callerId,
            };
        }
        return {
            payment: await tx.payment.create({
                data: {
                    ...paymentData,
                    emergencyRequestId: request.id,
                },
            }),
            callerId: request.callerId,
        };
    });
    await Promise.allSettled([
        (0, notify_1.createNotification)({
            userId: callerId,
            type: "PAYMENT_RECEIVED",
            title: "Cash payment received",
            message: `Cash payment of ${payment.amount} BDT for your emergency request was confirmed.`,
            meta: { emergencyRequestId: payload.emergencyRequestId, paymentId: payment.id },
        }),
        (0, auditLog_1.writeAuditLog)({
            actorId: driverUser.userId,
            action: "PAYMENT",
            entityType: "Payment",
            entityId: payment.id,
            message: `Cash payment confirmed for emergency request ${payload.emergencyRequestId}`,
            meta: { emergencyRequestId: payload.emergencyRequestId, amount: String(payment.amount) },
        }),
    ]);
    return payment;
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
const getAllPayments = async (query, isDemo = false) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = {};
    if (isDemo)
        where.emergencyRequest = { caller: { email: demoAccountPolicy_1.demoEmailFilter } };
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
                    select: {
                        id: true,
                        pickupAddress: true,
                        status: true,
                        caller: { select: { id: true, name: true, email: true, phone: true } },
                    },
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
        include: {
            emergencyRequest: {
                include: {
                    caller: {
                        select: { id: true, name: true, email: true, phone: true, role: true, profileImage: true },
                    },
                },
            },
        },
    });
    if (!payment)
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Payment not found");
    if (user.role === "USER" && payment.emergencyRequest.callerId !== user.userId) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "You are not allowed to view this payment");
    }
    if (user.role === "ADMIN" && user.isDemo && !(0, demoAccountPolicy_1.isDemoEmail)(payment.emergencyRequest.caller.email)) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Payment not found");
    }
    return payment;
};
exports.PaymentService = {
    initiatePayment,
    confirmCashPayment,
    executeBkashPaymentFlow,
    handleBkashFailOrCancel,
    handleSslCommerzIpn,
    handleSslCommerzFailOrCancel,
    getMyPayments,
    getAllPayments,
    getSinglePayment,
};
//# sourceMappingURL=payment.service.js.map