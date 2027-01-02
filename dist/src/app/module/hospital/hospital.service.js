"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HospitalService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const auditLog_1 = require("../../lib/auditLog");
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const pagination_1 = require("../../utils/pagination");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const createHospital = async (payload, adminId) => {
    const hospital = await prisma_1.prisma.hospital.create({ data: payload });
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "CREATE",
        entityType: "Hospital",
        entityId: hospital.id,
        message: `Hospital "${hospital.name}" added`,
    });
    return hospital;
};
const getAllHospitals = async (query, activeOnly = false, isDemo = false) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = { isDeleted: false };
    if (isDemo) {
        where.AND = [
            {
                OR: [
                    { emergencyRequests: { some: { caller: { email: demoAccountPolicy_1.demoEmailFilter } } } },
                    { ambulances: { some: { driver: { is: { user: { is: { email: demoAccountPolicy_1.demoEmailFilter } } } } } } },
                ],
            },
        ];
    }
    if (activeOnly) {
        where.isActive = true;
    }
    else if (query.isActive !== undefined) {
        where.isActive = query.isActive === "true";
    }
    if (query.searchTerm) {
        where.OR = [
            { name: { contains: query.searchTerm, mode: "insensitive" } },
            { address: { contains: query.searchTerm, mode: "insensitive" } },
        ];
    }
    const [hospitals, total] = await Promise.all([
        prisma_1.prisma.hospital.findMany({ where, take: limit, skip, orderBy: { [sortBy]: sortOrder } }),
        prisma_1.prisma.hospital.count({ where }),
    ]);
    return { data: hospitals, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getSingleHospital = async (id, isDemo = false) => {
    const hospital = await prisma_1.prisma.hospital.findFirst({
        where: {
            id,
            ...(isDemo
                ? {
                    OR: [
                        { emergencyRequests: { some: { caller: { email: demoAccountPolicy_1.demoEmailFilter } } } },
                        { ambulances: { some: { driver: { is: { user: { is: { email: demoAccountPolicy_1.demoEmailFilter } } } } } } },
                    ],
                }
                : {}),
        },
    });
    if (!hospital || hospital.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Hospital not found");
    }
    return hospital;
};
const updateHospital = async (id, payload) => {
    const hospital = await prisma_1.prisma.hospital.findUnique({ where: { id } });
    if (!hospital || hospital.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Hospital not found");
    }
    return prisma_1.prisma.hospital.update({ where: { id }, data: payload });
};
const softDeleteHospital = async (id, adminId) => {
    const hospital = await prisma_1.prisma.hospital.findUnique({ where: { id } });
    if (!hospital || hospital.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Hospital not found");
    }
    const updated = await prisma_1.prisma.hospital.update({
        where: { id },
        data: { isDeleted: true, deletedAt: new Date(), isActive: false },
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "DELETE",
        entityType: "Hospital",
        entityId: id,
        message: `Hospital "${hospital.name}" removed`,
    });
    return updated;
};
exports.HospitalService = {
    createHospital,
    getAllHospitals,
    getSingleHospital,
    updateHospital,
    softDeleteHospital,
};
//# sourceMappingURL=hospital.service.js.map