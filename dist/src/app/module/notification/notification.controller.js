"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const notification_service_1 = require("./notification.service");
const getMyNotifications = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await notification_service_1.NotificationService.getMyNotifications(user.userId, req.query, user.isDemo && user.role === "ADMIN");
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Notifications fetched successfully",
        data: { notifications: result.data, unreadCount: result.unreadCount },
        meta: result.meta,
    });
});
const markAsRead = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const notificationId = Array.isArray(req.params.notificationId)
        ? req.params.notificationId[0]
        : req.params.notificationId;
    if (!notificationId) {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Invalid notification id",
            data: null,
        });
    }
    const result = await notification_service_1.NotificationService.markAsRead(user.userId, notificationId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Notification marked as read",
        data: result,
    });
});
const markAllAsRead = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    await notification_service_1.NotificationService.markAllAsRead(user.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "All notifications marked as read",
        data: null,
    });
});
exports.NotificationController = {
    getMyNotifications,
    markAsRead,
    markAllAsRead,
};
//# sourceMappingURL=notification.controller.js.map