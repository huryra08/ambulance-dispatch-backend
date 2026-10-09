"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const crypto_1 = __importDefault(require("crypto"));
const ejs_1 = __importDefault(require("ejs"));
const http_status_1 = __importDefault(require("http-status"));
const path_1 = __importDefault(require("path"));
//import { AuthProvider, Role, UserStatus } from "../../../generated/prisma";
const config_1 = __importDefault(require("../../config"));
const googleAuth_1 = require("../../lib/googleAuth");
const nodemailer_1 = require("../../lib/nodemailer");
const prisma_1 = require("../../lib/prisma");
const redis_1 = require("../../lib/redis");
const AppError_1 = require("../../utils/AppError");
const jwt_1 = require("../../utils/jwt");
const enums_1 = require("../../../../prisma/generated/prisma/enums");
const OTP_EXPIRY_SECONDS = 5 * 60;
const generateAuthTokens = (user) => {
    const jwtPayload = {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
    const accessToken = jwt_1.jwtUtils.createToken(jwtPayload, config_1.default.jwt_access_secret, config_1.default.jwt_access_expires_in);
    const refreshToken = jwt_1.jwtUtils.createToken(jwtPayload, config_1.default.jwt_refresh_secret, config_1.default.jwt_refresh_expires_in);
    return { accessToken, refreshToken };
};
const renderTemplate = async (templateName, data) => {
    const templatePath = path_1.default.join(process.cwd(), "src/app/templates", `${templateName}.ejs`);
    return ejs_1.default.renderFile(templatePath, data);
};
const registerUser = async (payload) => {
    const email = payload.email.trim().toLowerCase();
    const existingUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new AppError_1.AppError(http_status_1.default.CONFLICT, "A user with this email already exists");
    }
    const hashedPassword = await bcryptjs_1.default.hash(payload.password, Number(config_1.default.bcrypt_salt_rounds));
    const otp = crypto_1.default.randomInt(100000, 1000000).toString();
    await redis_1.redisClient.set(`register-otp:${email}`, otp, { EX: OTP_EXPIRY_SECONDS });
    await redis_1.redisClient.set(`register-data:${email}`, JSON.stringify({
        name: payload.name,
        email,
        phone: payload.phone,
        password: hashedPassword,
    }), { EX: OTP_EXPIRY_SECONDS });
    const html = await renderTemplate("registration-otp", {
        name: payload.name,
        otp,
        expirationMinutes: OTP_EXPIRY_SECONDS / 60,
    });
    await nodemailer_1.transporter.sendMail({
        from: config_1.default.email_sender,
        to: email,
        subject: "Verify your email - Emergency Ambulance Dispatch",
        html,
    });
};
const verifyEmail = async (payload) => {
    const email = payload.email.trim().toLowerCase();
    const existingUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (existingUser?.emailVerified) {
        throw new AppError_1.AppError(http_status_1.default.CONFLICT, "Email is already verified");
    }
    const otpKey = `register-otp:${email}`;
    const redisOtp = await redis_1.redisClient.get(otpKey);
    if (!redisOtp) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "OTP expired. Please register again.");
    }
    if (redisOtp !== payload.otp) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Invalid OTP");
    }
    const dataKey = `register-data:${email}`;
    const redisData = await redis_1.redisClient.get(dataKey);
    if (!redisData) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Registration session expired. Please register again.");
    }
    const parsed = JSON.parse(redisData);
    const user = await prisma_1.prisma.user.create({
        data: {
            name: parsed.name,
            email: parsed.email,
            phone: parsed.phone,
            password: parsed.password,
            role: enums_1.Role.USER,
            status: enums_1.UserStatus.ACTIVE,
            emailVerified: true,
            authProvider: enums_1.AuthProvider.CREDENTIAL,
        },
    });
    await redis_1.redisClient.del([otpKey, dataKey]);
    const html = await renderTemplate("welcome", { name: user.name });
    await nodemailer_1.transporter.sendMail({
        from: config_1.default.email_sender,
        to: user.email,
        subject: "Welcome to Emergency Ambulance Dispatch",
        html,
    });
    const tokens = generateAuthTokens(user);
    const { password: _pw, ...safeUser } = user;
    return { user: safeUser, ...tokens };
};
const loginUser = async (payload) => {
    const email = payload.email.trim().toLowerCase();
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "User not found");
    }
    if (user.isDeleted || user.status === enums_1.UserStatus.DELETED) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "This account has been deleted");
    }
    if (user.status === enums_1.UserStatus.BLOCKED) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "This account has been blocked");
    }
    if (!user.emailVerified) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "Please verify your email before logging in");
    }
    if (!user.password) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "This account uses Google Sign-In. Please continue with Google.");
    }
    const isPasswordMatched = await bcryptjs_1.default.compare(payload.password, user.password);
    if (!isPasswordMatched) {
        throw new AppError_1.AppError(http_status_1.default.UNAUTHORIZED, "Invalid credentials");
    }
    return generateAuthTokens(user);
};
const getMe = async (requestUser) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: requestUser.userId },
        include: { driver: { include: { ambulance: true } } },
        omit: { password: true },
    });
    if (!user) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "User not found");
    }
    return user;
};
const refreshToken = async (token) => {
    const verified = jwt_1.jwtUtils.verifyToken(token, config_1.default.jwt_refresh_secret);
    if (!verified.success || !verified.data) {
        throw new AppError_1.AppError(http_status_1.default.UNAUTHORIZED, "Invalid or expired refresh token");
    }
    const data = verified.data;
    const user = await prisma_1.prisma.user.findUnique({ where: { id: data.userId } });
    if (!user || user.isDeleted || user.status !== enums_1.UserStatus.ACTIVE) {
        throw new AppError_1.AppError(http_status_1.default.UNAUTHORIZED, "User is inactive or not found");
    }
    return generateAuthTokens(user);
};
const googleLogin = async (payload) => {
    let googlePayload;
    try {
        const ticket = await googleAuth_1.googleClient.verifyIdToken({
            idToken: payload.idToken,
            audience: config_1.default.google_client_id,
        });
        googlePayload = ticket.getPayload();
    }
    catch (error) {
        throw new AppError_1.AppError(http_status_1.default.UNAUTHORIZED, "Invalid or expired Google id token");
    }
    if (!googlePayload?.email) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Google account has no email associated");
    }
    const email = googlePayload.email.trim().toLowerCase();
    let user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        user = await prisma_1.prisma.user.create({
            data: {
                name: googlePayload.name || email.split("@")[0] || email,
                email,
                role: enums_1.Role.USER,
                status: enums_1.UserStatus.ACTIVE,
                googleId: googlePayload.sub,
                authProvider: enums_1.AuthProvider.GOOGLE,
                emailVerified: true,
            },
        });
        const html = await renderTemplate("welcome", { name: user.name });
        await nodemailer_1.transporter.sendMail({
            from: config_1.default.email_sender,
            to: user.email,
            subject: "Welcome to Emergency Ambulance Dispatch",
            html,
        });
    }
    else {
        if (user.isDeleted || user.status === enums_1.UserStatus.DELETED) {
            throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "This account has been deleted");
        }
        if (user.status === enums_1.UserStatus.BLOCKED) {
            throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "This account has been blocked");
        }
        if (!user.googleId) {
            user = await prisma_1.prisma.user.update({
                where: { id: user.id },
                data: { googleId: googlePayload.sub, emailVerified: true },
            });
        }
    }
    return generateAuthTokens(user);
};
const forgotPassword = async (payload) => {
    const email = payload.email.trim().toLowerCase();
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "User not found");
    }
    if (user.status === enums_1.UserStatus.BLOCKED) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "This account has been blocked");
    }
    if (user.isDeleted || user.status === enums_1.UserStatus.DELETED) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "This account has been deleted");
    }
    if (!user.password && user.authProvider === enums_1.AuthProvider.GOOGLE) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "This account uses Google Sign-In and has no password to reset");
    }
    const otp = crypto_1.default.randomInt(100000, 1000000).toString();
    await redis_1.redisClient.set(`forgot-password-otp:${email}`, otp, { EX: OTP_EXPIRY_SECONDS });
    const html = await renderTemplate("forgot-password", {
        name: user.name,
        otp,
        expirationMinutes: OTP_EXPIRY_SECONDS / 60,
    });
    await nodemailer_1.transporter.sendMail({
        from: config_1.default.email_sender,
        to: user.email,
        subject: "Reset your password",
        html
    });
};
const resetPassword = async (payload) => {
    const email = payload.email.trim().toLowerCase();
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "User not found");
    }
    const otpKey = `forgot-password-otp:${email}`;
    const redisOtp = await redis_1.redisClient.get(otpKey);
    if (!redisOtp) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "OTP expired. Please request a new one.");
    }
    if (redisOtp !== payload.otp) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Invalid OTP");
    }
    const hashedPassword = await bcryptjs_1.default.hash(payload.newPassword, Number(config_1.default.bcrypt_salt_rounds));
    await prisma_1.prisma.user.update({
        where: { email },
        data: { password: hashedPassword, needPasswordChange: false },
    });
    await redis_1.redisClient.del([otpKey]);
    const html = await renderTemplate("reset-password-success", { name: user.name });
    await nodemailer_1.transporter.sendMail({
        from: config_1.default.email_sender,
        to: user.email,
        subject: "Your password was changed",
        html,
    });
};
const changePassword = async (requestUser, payload) => {
    const user = await prisma_1.prisma.user.findUnique({ where: { id: requestUser.userId } });
    if (!user || !user.password) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Password change is not available for this account");
    }
    const isMatched = await bcryptjs_1.default.compare(payload.oldPassword, user.password);
    if (!isMatched) {
        throw new AppError_1.AppError(http_status_1.default.UNAUTHORIZED, "Old password is incorrect");
    }
    const hashedPassword = await bcryptjs_1.default.hash(payload.newPassword, Number(config_1.default.bcrypt_salt_rounds));
    await prisma_1.prisma.user.update({
        where: { id: user.id },
        data: { password: hashedPassword, needPasswordChange: false },
    });
};
exports.AuthService = {
    registerUser,
    verifyEmail,
    loginUser,
    getMe,
    refreshToken,
    googleLogin,
    forgotPassword,
    resetPassword,
    changePassword,
};
//# sourceMappingURL=auth.service.js.map