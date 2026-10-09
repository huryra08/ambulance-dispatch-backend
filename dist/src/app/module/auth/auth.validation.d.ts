import { z } from "zod";
export declare const AuthValidation: {
    RegisterZodSchema: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodString;
        phone: z.ZodOptional<z.ZodString>;
        password: z.ZodString;
    }, z.core.$strip>;
    VerifyEmailZodSchema: z.ZodObject<{
        email: z.ZodString;
        otp: z.ZodString;
    }, z.core.$strip>;
    LoginZodSchema: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, z.core.$strip>;
    GoogleLoginZodSchema: z.ZodObject<{
        idToken: z.ZodString;
    }, z.core.$strip>;
    ForgotPasswordZodSchema: z.ZodObject<{
        email: z.ZodString;
    }, z.core.$strip>;
    ResetPasswordZodSchema: z.ZodObject<{
        email: z.ZodString;
        otp: z.ZodString;
        newPassword: z.ZodString;
    }, z.core.$strip>;
    ChangePasswordZodSchema: z.ZodObject<{
        oldPassword: z.ZodString;
        newPassword: z.ZodString;
    }, z.core.$strip>;
};
//# sourceMappingURL=auth.validation.d.ts.map