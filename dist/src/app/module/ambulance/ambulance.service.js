"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmbulanceService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const auditLog_1 = require("../../lib/auditLog");
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const pagination_1 = require("../../utils/pagination");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const createAmbulance = async (payload, adminId) => {
    const existing = await prisma_1.prisma.ambulance.findUnique({ where: { plateNumber: payload.plateNumber } });
    if (existing) {
        throw new AppError_1.AppError(http_status_1.default.CONFLICT, "An ambulance with this plate number already exists");
    }
    if (payload.driverId) {
        const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { id: payload.driverId } });
        if (!driver || driver.isDeleted) {
            throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver not found");
        }
    }
    const ambulance = await prisma_1.prisma.ambulance.create({
        data: {
            plateNumber: payload.plateNumber,
            type: payload.type,
            homeHospitalId: payload.homeHospitalId,
            driverId: payload.driverId,
        },
        include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true },
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "CREATE",
        entityType: "Ambulance",
        entityId: ambulance.id,
        message: `Ambulance ${ambulance.plateNumber} added to fleet`,
    });
    return ambulance;
};
const getAllAmbulances = async (query, isDemo = false) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = { isDeleted: false };
    if (isDemo) {
        where.driver = { is: { user: { is: { email: demoAccountPolicy_1.demoEmailFilter } } } };
    }
    if (query.status)
        where.status = query.status;
    if (query.type)
        where.type = query.type;
    if (query.searchTerm) {
        where.plateNumber = { contains: query.searchTerm, mode: "insensitive" };
    }
    const [ambulances, total] = await Promise.all([
        prisma_1.prisma.ambulance.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true },
        }),
        prisma_1.prisma.ambulance.count({ where }),
    ]);
    return { data: ambulances, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getSingleAmbulance = async (id, isDemo = false) => {
    const ambulance = await prisma_1.prisma.ambulance.findUnique({
        where: {
            id,
            ...(isDemo ? { driver: { is: { user: { is: { email: demoAccountPolicy_1.demoEmailFilter } } } } } : {}),
        },
        include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true },
    });
    if (!ambulance || ambulance.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Ambulance not found");
    }
    return ambulance;
};
const updateAmbulance = async (id, payload) => {
    const ambulance = await prisma_1.prisma.ambulance.findUnique({ where: { id } });
    if (!ambulance || ambulance.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Ambulance not found");
    }
    return prisma_1.prisma.ambulance.update({
        where: { id },
        data: payload,
        include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true },
    });
};
const softDeleteAmbulance = async (id, adminId) => {
    const ambulance = await prisma_1.prisma.ambulance.findUnique({ where: { id } });
    if (!ambulance || ambulance.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Ambulance not found");
    }
    const updated = await prisma_1.prisma.ambulance.update({
        where: { id },
        data: { isDeleted: true, deletedAt: new Date(), status: "OUT_OF_SERVICE" },
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "DELETE",
        entityType: "Ambulance",
        entityId: id,
        message: `Ambulance ${ambulance.plateNumber} removed from fleet`,
    });
    return updated;
};
exports.AmbulanceService = {
    createAmbulance,
    getAllAmbulances,
    getSingleAmbulance,
    updateAmbulance,
    softDeleteAmbulance,
};
//# sourceMappingURL=ambulance.service.js.map