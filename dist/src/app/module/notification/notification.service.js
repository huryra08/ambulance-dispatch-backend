"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = exports.getDemoAdminNotifications = void 0;
const http_status_1 = __importDefault(require("http-status"));
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const pagination_1 = require("../../utils/pagination");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const getDemoAdminNotifications = async (userId, query = {}) => {
    const demoRequests = await prisma_1.prisma.emergencyRequest.findMany({
        where: { caller: { email: demoAccountPolicy_1.demoEmailFilter } },
        select: { id: true },
    });
    const demoRequestIds = new Set(demoRequests.map(({ id }) => id));
    const notifications = await prisma_1.prisma.notification.findMany({
        where: {
            userId,
            ...(query.isRead !== undefined ? { isRead: query.isRead === "true" } : {}),
        },
        orderBy: { createdAt: "desc" },
    });
    return notifications.filter((notification) => {
        const meta = notification.meta;
        return (typeof meta === "object" &&
            meta !== null &&
            "emergencyRequestId" in meta &&
            typeof meta.emergencyRequestId === "string" &&
            demoRequestIds.has(meta.emergencyRequestId));
    });
};
exports.getDemoAdminNotifications = getDemoAdminNotifications;
const getMyNotifications = async (userId, query, isDemoAdmin = false) => {
    const { page, limit, skip } = (0, pagination_1.buildPagination)(query);
    const where = { userId, ...(query.isRead !== undefined ? { isRead: query.isRead === "true" } : {}) };
    if (isDemoAdmin) {
        const notifications = await (0, exports.getDemoAdminNotifications)(userId, query);
        const unreadCount = notifications.filter(({ isRead }) => !isRead).length;
        const total = notifications.length;
        return {
            data: notifications.slice(skip, skip + limit),
            meta: (0, pagination_1.buildMeta)(page, limit, total),
            unreadCount,
        };
    }
    const [notifications, total, unreadCount] = await Promise.all([
        prisma_1.prisma.notification.findMany({ where, take: limit, skip, orderBy: { createdAt: "desc" } }),
        prisma_1.prisma.notification.count({ where }),
        prisma_1.prisma.notification.count({ where: { userId, isRead: false } }),
    ]);
    return { data: notifications, meta: (0, pagination_1.buildMeta)(page, limit, total), unreadCount };
};
const markAsRead = async (userId, notificationId) => {
    const notification = await prisma_1.prisma.notification.findUnique({ where: { id: notificationId } });
    if (!notification || notification.userId !== userId) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Notification not found");
    }
    return prisma_1.prisma.notification.update({ where: { id: notificationId }, data: { isRead: true } });
};
const markAllAsRead = async (userId) => {
    await prisma_1.prisma.notification.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
    return null;
};
exports.NotificationService = {
    getDemoAdminNotifications: exports.getDemoAdminNotifications,
    getMyNotifications,
    markAsRead,
    markAllAsRead,
};
//# sourceMappingURL=notification.service.js.map