"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const cloudinary_1 = require("../../lib/cloudinary");
const notification_service_1 = require("../notification/notification.service");
const updateMyProfile = async (userId, payload) => {
    const user = await prisma_1.prisma.user.update({
        where: { id: userId },
        data: payload,
        omit: { password: true },
    });
    return user;
};
const getMyNotifications = async (userId, isDemoAdmin = false) => {
    if (isDemoAdmin) {
        return (await (0, notification_service_1.getDemoAdminNotifications)(userId)).slice(0, 50);
    }
    return prisma_1.prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 50,
    });
};
const markNotificationRead = async (userId, notificationId) => {
    const notification = await prisma_1.prisma.notification.findUnique({ where: { id: notificationId } });
    if (!notification || notification.userId !== userId) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Notification not found");
    }
    return prisma_1.prisma.notification.update({
        where: { id: notificationId },
        data: { isRead: true },
    });
};
const updateMyAvatar = async (userId, file) => {
    if (!file) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "No image file was uploaded");
    }
    const existingUser = await prisma_1.prisma.user.findUnique({ where: { id: userId } });
    if (!existingUser) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "User not found");
    }
    const uploadResult = await (0, cloudinary_1.uploadBufferToCloudinary)(file.buffer, {
        folder: "ambulance-dispatch/avatars",
        publicId: userId,
    });
    if (existingUser.profileImage) {
        const oldPublicId = (0, cloudinary_1.extractPublicIdFromUrl)(existingUser.profileImage);
        if (oldPublicId && oldPublicId !== uploadResult.public_id) {
            await (0, cloudinary_1.deleteFromCloudinary)(oldPublicId);
        }
    }
    return prisma_1.prisma.user.update({
        where: { id: userId },
        data: { profileImage: uploadResult.secure_url },
        omit: { password: true },
    });
};
exports.UserService = {
    updateMyProfile,
    updateMyAvatar,
    getMyNotifications,
    markNotificationRead,
};
//# sourceMappingURL=user.service.js.map