"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAdminNotifications = exports.createNotification = void 0;
const prisma_1 = require("./prisma");
const createNotification = async (payload) => {
    try {
        await prisma_1.prisma.notification.create({
            data: {
                userId: payload.userId,
                type: payload.type,
                title: payload.title,
                message: payload.message,
                meta: payload.meta ? payload.meta : undefined,
            },
        });
    }
    catch (error) {
        console.error("Failed to create notification:", error);
    }
};
exports.createNotification = createNotification;
const createAdminNotifications = async (payload) => {
    try {
        const admins = await prisma_1.prisma.user.findMany({
            where: { role: "ADMIN", status: "ACTIVE", isDeleted: false },
            select: { id: true },
        });
        await Promise.all(admins.map(({ id }) => (0, exports.createNotification)({ ...payload, userId: id })));
    }
    catch (error) {
        console.error("Failed to create admin notifications:", error);
    }
};
exports.createAdminNotifications = createAdminNotifications;
//# sourceMappingURL=notify.js.map