"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const AppError_1 = require("../../utils/AppError");
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const auth_service_1 = require("./auth.service");
const config_1 = __importDefault(require("../../config"));
const COOKIE_OPTS_ACCESS = {
    httpOnly: true,
    secure: config_1.default.node_env === "development" ? false : true,
    sameSite: config_1.default.node_env === "development" ? "lax" : "none",
    maxAge: 1000 * 60 * 60 * 24,
};
const COOKIE_OPTS_REFRESH = {
    httpOnly: true,
    secure: config_1.default.node_env === "development" ? false : true,
    sameSite: config_1.default.node_env === "development" ? "lax" : "none",
    maxAge: 1000 * 60 * 60 * 24 * 30,
};
const setAuthCookies = (res, accessToken, refreshToken) => {
    res.cookie("accessToken", accessToken, COOKIE_OPTS_ACCESS);
    res.cookie("refreshToken", refreshToken, COOKIE_OPTS_REFRESH);
};
const register = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await auth_service_1.AuthService.registerUser(req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        message: `Verification OTP sent to ${req.body.email}`,
        data: null,
    });
});
const verifyEmail = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await auth_service_1.AuthService.verifyEmail(req.body);
    setAuthCookies(res, result.accessToken, result.refreshToken);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        message: "Email verified successfully",
        data: result,
    });
});
const login = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await auth_service_1.AuthService.loginUser(req.body);
    setAuthCookies(res, result.accessToken, result.refreshToken);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Logged in successfully",
        data: result,
    });
});
const googleLogin = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await auth_service_1.AuthService.googleLogin(req.body);
    setAuthCookies(res, result.accessToken, result.refreshToken);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Logged in with Google successfully",
        data: result,
    });
});
const getMe = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    if (!user)
        throw new AppError_1.AppError(http_status_1.default.UNAUTHORIZED, "Missing user in request");
    const result = await auth_service_1.AuthService.getMe(user);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Profile fetched successfully",
        data: result,
    });
});
const refreshToken = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const token = req.cookies?.refreshToken || req.body.refreshToken;
    if (!token)
        throw new AppError_1.AppError(http_status_1.default.UNAUTHORIZED, "Refresh token is missing");
    const result = await auth_service_1.AuthService.refreshToken(token);
    setAuthCookies(res, result.accessToken, result.refreshToken);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "New tokens generated successfully",
        data: result,
    });
});
const logout = (0, catchAsync_1.catchAsync)(async (_req, res) => {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Logged out successfully",
        data: null,
    });
});
const forgotPassword = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await auth_service_1.AuthService.forgotPassword(req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: `Password reset OTP sent to ${req.body.email}`,
        data: null,
    });
});
const resetPassword = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await auth_service_1.AuthService.resetPassword(req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Password reset successfully",
        data: null,
    });
});
const changePassword = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    await auth_service_1.AuthService.changePassword(user, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Password changed successfully",
        data: null,
    });
});
exports.AuthController = {
    register,
    verifyEmail,
    login,
    googleLogin,
    getMe,
    refreshToken,
    logout,
    forgotPassword,
    resetPassword,
    changePassword,
};
//# sourceMappingURL=auth.controller.js.map