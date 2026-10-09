"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthValidation = void 0;
const zod_1 = require("zod");
const RegisterZodSchema = zod_1.z.object({
    name: zod_1.z.string({ message: "Name is required" }).min(2).max(100),
    email: zod_1.z.string({ message: "Email is required" }).email(),
    phone: zod_1.z.string().min(6).max(20).optional(),
    password: zod_1.z
        .string({ message: "Password is required" })
        .min(6, "Password must be at least 6 characters"),
});
const VerifyEmailZodSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    otp: zod_1.z.string().length(6, "OTP must be 6 digits"),
});
const LoginZodSchema = zod_1.z.object({
    email: zod_1.z.string({ message: "Email is required" }).email(),
    password: zod_1.z.string({ message: "Password is required" }),
});
const GoogleLoginZodSchema = zod_1.z.object({
    idToken: zod_1.z
        .string({ message: "Google idToken is required" })
        .trim()
        .min(1, "Google idToken is required"),
});
const ForgotPasswordZodSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
});
const ResetPasswordZodSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    otp: zod_1.z.string().length(6, "OTP must be 6 digits"),
    newPassword: zod_1.z.string().min(6, "Password must be at least 6 characters"),
});
const ChangePasswordZodSchema = zod_1.z.object({
    oldPassword: zod_1.z.string({ message: "Old password is required" }),
    newPassword: zod_1.z
        .string({ message: "New password is required" })
        .min(6, "Password must be at least 6 characters"),
});
exports.AuthValidation = {
    RegisterZodSchema,
    VerifyEmailZodSchema,
    LoginZodSchema,
    GoogleLoginZodSchema,
    ForgotPasswordZodSchema,
    ResetPasswordZodSchema,
    ChangePasswordZodSchema,
};
//# sourceMappingURL=auth.validation.js.map