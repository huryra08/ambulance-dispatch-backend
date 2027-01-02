"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const config_1 = __importDefault(require("../../config"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const payment_service_1 = require("./payment.service");
const initiatePayment = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await payment_service_1.PaymentService.initiatePayment(req.user, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Payment session initiated",
        data: result,
    });
});
const confirmCashPayment = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await payment_service_1.PaymentService.confirmCashPayment(req.user, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Cash payment confirmed successfully",
        data: result,
    });
});
const bkashExecute = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await payment_service_1.PaymentService.executeBkashPaymentFlow(req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "bKash payment completed successfully",
        data: result,
    });
});
const bkashCallback = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const callbackData = {
        ...req.query,
        ...req.body,
    };
    const { paymentID, status, statusMessage } = callbackData;
    if (status !== "success" || !paymentID) {
        const normalizedStatus = status?.toLowerCase();
        const paymentStatus = normalizedStatus === "cancel" || normalizedStatus === "cancelled"
            ? "CANCELLED"
            : "FAILED";
        const failureReason = statusMessage || status || "bKash payment was cancelled";
        if (paymentID) {
            await payment_service_1.PaymentService.handleBkashFailOrCancel(paymentID, paymentStatus, failureReason);
        }
        const reason = encodeURIComponent(failureReason);
        return res.redirect(`${config_1.default.frontend_url}/payment/failed?reason=${reason}`);
    }
    try {
        await payment_service_1.PaymentService.executeBkashPaymentFlow({ paymentID });
        return res.redirect(`${config_1.default.frontend_url}/payment/success`);
    }
    catch (error) {
        const reason = error instanceof Error ? error.message : "bKash payment execution failed";
        console.error(`bKash callback execution failed for ${paymentID}:`, error);
        return res.redirect(`${config_1.default.frontend_url}/payment/failed?reason=${encodeURIComponent(reason)}`);
    }
});
const sslCommerzSuccess = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await payment_service_1.PaymentService.handleSslCommerzIpn(req.body);
    res.redirect(`${config_1.default.frontend_url}/payment/success`);
});
const sslCommerzIpn = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await payment_service_1.PaymentService.handleSslCommerzIpn(req.body);
    res.status(http_status_1.default.OK).json({ success: true });
});
const sslCommerzFail = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await payment_service_1.PaymentService.handleSslCommerzFailOrCancel(req.body.tran_id, "FAILED");
    res.redirect(`${config_1.default.frontend_url}/payment/failed`);
});
const sslCommerzCancel = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await payment_service_1.PaymentService.handleSslCommerzFailOrCancel(req.body.tran_id, "CANCELLED");
    res.redirect(`${config_1.default.frontend_url}/payment/cancelled`);
});
const getMyPayments = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await payment_service_1.PaymentService.getMyPayments(req.user, req.query);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "My payments fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getAllPayments = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await payment_service_1.PaymentService.getAllPayments(req.query, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "All payments fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getSinglePayment = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const paymentId = Array.isArray(req.params.paymentId)
        ? req.params.paymentId[0]
        : req.params.paymentId;
    if (!paymentId) {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Payment id is required",
            data: undefined
        });
    }
    const result = await payment_service_1.PaymentService.getSinglePayment(paymentId, req.user);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Payment fetched successfully",
        data: result,
    });
});
exports.PaymentController = {
    initiatePayment,
    confirmCashPayment,
    bkashExecute,
    bkashCallback,
    sslCommerzSuccess,
    sslCommerzIpn,
    sslCommerzFail,
    sslCommerzCancel,
    getMyPayments,
    getAllPayments,
    getSinglePayment,
};
//# sourceMappingURL=payment.controller.js.map