import { z } from "zod";

const InitiatePaymentZodSchema = z.object({
	emergencyRequestId: z.string().uuid(),
	gateway: z.enum(["BKASH", "SSLCOMMERZ"]),
});

const BkashExecuteZodSchema = z.object({
	paymentID: z.string().min(1),
});

const ConfirmCashPaymentZodSchema = z.object({
	emergencyRequestId: z.string().uuid(),
});

export const PaymentValidation = {
	InitiatePaymentZodSchema,
	BkashExecuteZodSchema,
	ConfirmCashPaymentZodSchema,
};
