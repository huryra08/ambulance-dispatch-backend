import { z } from "zod";
export declare const PaymentValidation: {
    InitiatePaymentZodSchema: z.ZodObject<{
        emergencyRequestId: z.ZodString;
        gateway: z.ZodEnum<{
            BKASH: "BKASH";
            SSLCOMMERZ: "SSLCOMMERZ";
        }>;
    }, z.core.$strip>;
    BkashExecuteZodSchema: z.ZodObject<{
        paymentID: z.ZodString;
    }, z.core.$strip>;
    ConfirmCashPaymentZodSchema: z.ZodObject<{
        emergencyRequestId: z.ZodString;
    }, z.core.$strip>;
};
//# sourceMappingURL=payment.validation.d.ts.map