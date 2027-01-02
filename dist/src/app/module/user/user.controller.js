"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const user_service_1 = require("./user.service");
const updateMyProfile = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await user_service_1.UserService.updateMyProfile(user.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Profile updated successfully",
        data: result,
    });
});
const getMyNotifications = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await user_service_1.UserService.getMyNotifications(user.userId, user.isDemo && user.role === "ADMIN");
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Notifications fetched successfully",
        data: result,
    });
});
const markNotificationRead = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const notificationId = Array.isArray(req.params.notificationId)
        ? req.params.notificationId[0] ?? ""
        : req.params.notificationId ?? "";
    const result = await user_service_1.UserService.markNotificationRead(user.userId, notificationId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Notification marked as read",
        data: result,
    });
});
const updateMyAvatar = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await user_service_1.UserService.updateMyAvatar(user.userId, req.file);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Avatar updated successfully",
        data: result,
    });
});
exports.UserController = {
    updateMyProfile,
    updateMyAvatar,
    getMyNotifications,
    markNotificationRead,
};
//# sourceMappingURL=user.controller.js.map