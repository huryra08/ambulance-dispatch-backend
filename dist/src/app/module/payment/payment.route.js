"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentRoutes = void 0;
const express_1 = require("express");
const checkAuth_1 = require("../../middleware/checkAuth");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const validateRequest_1 = require("../../middleware/validateRequest");
const payment_controller_1 = require("./payment.controller");
const payment_validation_1 = require("./payment.validation");
const enums_1 = require("../../../../prisma/generated/prisma/enums");
const router = (0, express_1.Router)();
// --- Caller-initiated checkout ---
router.post("/initiate", (0, checkAuth_1.auth)(enums_1.Role.USER), (0, validateRequest_1.validateRequest)(payment_validation_1.PaymentValidation.InitiatePaymentZodSchema), payment_controller_1.PaymentController.initiatePayment);
router.post("/cash/confirm", (0, checkAuth_1.auth)(enums_1.Role.DRIVER), (0, validateRequest_1.validateRequest)(payment_validation_1.PaymentValidation.ConfirmCashPaymentZodSchema), payment_controller_1.PaymentController.confirmCashPayment);
router.post("/bkash/execute", (0, checkAuth_1.auth)(enums_1.Role.USER), (0, validateRequest_1.validateRequest)(payment_validation_1.PaymentValidation.BkashExecuteZodSchema), payment_controller_1.PaymentController.bkashExecute);
router.get("/bkash/callback", payment_controller_1.PaymentController.bkashCallback); // bKash server -> our server redirect, no auth possible
router.post("/bkash/callback", payment_controller_1.PaymentController.bkashCallback);
router.post("/sslcommerz/success", payment_controller_1.PaymentController.sslCommerzSuccess);
router.post("/sslcommerz/fail", payment_controller_1.PaymentController.sslCommerzFail);
router.post("/sslcommerz/cancel", payment_controller_1.PaymentController.sslCommerzCancel);
router.post("/sslcommerz/ipn", payment_controller_1.PaymentController.sslCommerzIpn);
router.get("/my-payments", (0, checkAuth_1.auth)(enums_1.Role.USER), payment_controller_1.PaymentController.getMyPayments);
router.get("/all-payments", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, payment_controller_1.PaymentController.getAllPayments);
router.get("/:paymentId", (0, checkAuth_1.auth)(enums_1.Role.USER, enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, payment_controller_1.PaymentController.getSinglePayment);
exports.PaymentRoutes = router;
//# sourceMappingURL=payment.route.js.map