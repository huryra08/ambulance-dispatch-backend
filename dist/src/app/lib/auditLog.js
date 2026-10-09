"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeAuditLog = void 0;
const prisma_1 = require("./prisma");
const writeAuditLog = async (payload) => {
    try {
        await prisma_1.prisma.auditLog.create({
            data: {
                actorId: payload.actorId ?? null,
                action: payload.action,
                entityType: payload.entityType,
                entityId: payload.entityId ?? null,
                message: payload.message,
                meta: payload.meta ? payload.meta : undefined,
            },
        });
    }
    catch (error) {
        console.error("Failed to write audit log:", error);
    }
};
exports.writeAuditLog = writeAuditLog;
//# sourceMappingURL=auditLog.js.map