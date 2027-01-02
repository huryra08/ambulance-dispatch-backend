"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentValidation = void 0;
const zod_1 = require("zod");
const InitiatePaymentZodSchema = zod_1.z.object({
    emergencyRequestId: zod_1.z.string().uuid(),
    gateway: zod_1.z.enum(["BKASH", "SSLCOMMERZ"]),
});
const BkashExecuteZodSchema = zod_1.z.object({
    paymentID: zod_1.z.string().min(1),
});
const ConfirmCashPaymentZodSchema = zod_1.z.object({
    emergencyRequestId: zod_1.z.string().uuid(),
});
exports.PaymentValidation = {
    InitiatePaymentZodSchema,
    BkashExecuteZodSchema,
    ConfirmCashPaymentZodSchema,
};
//# sourceMappingURL=payment.validation.js.map