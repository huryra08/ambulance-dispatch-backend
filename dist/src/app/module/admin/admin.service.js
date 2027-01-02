"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const http_status_1 = __importDefault(require("http-status"));
//import type { Prisma, UserStatus } from "../../../generated/prisma";
const auditLog_1 = require("../../lib/auditLog");
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const pagination_1 = require("../../utils/pagination");
const emergencyRequest_service_1 = require("../emergencyRequest/emergencyRequest.service");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const getDashboardStats = async (isDemo = false) => {
    const demoUser = isDemo ? { email: demoAccountPolicy_1.demoEmailFilter } : {};
    const demoRequest = isDemo ? { caller: { email: demoAccountPolicy_1.demoEmailFilter } } : {};
    const demoDriver = isDemo ? { user: { email: demoAccountPolicy_1.demoEmailFilter } } : {};
    const demoAmbulance = isDemo
        ? { driver: { is: { user: { is: { email: demoAccountPolicy_1.demoEmailFilter } } } } }
        : {};
    const demoHospital = isDemo
        ? {
            OR: [
                { emergencyRequests: { some: { caller: { email: demoAccountPolicy_1.demoEmailFilter } } } },
                { ambulances: { some: { driver: { is: { user: { is: { email: demoAccountPolicy_1.demoEmailFilter } } } } } } },
            ],
        }
        : {};
    const [totalUsers, totalDrivers, totalAmbulances, availableAmbulances, totalHospitals, requestsByStatus, requestsByPriority, totalCompletedTrips, revenueAgg, pendingDriverVerifications,] = await Promise.all([
        prisma_1.prisma.user.count({ where: { role: "USER", isDeleted: false, ...demoUser } }),
        prisma_1.prisma.user.count({ where: { role: "DRIVER", isDeleted: false, ...demoUser } }),
        prisma_1.prisma.ambulance.count({ where: { isDeleted: false, ...demoAmbulance } }),
        prisma_1.prisma.ambulance.count({ where: { isDeleted: false, status: "AVAILABLE", ...demoAmbulance } }),
        prisma_1.prisma.hospital.count({ where: { isDeleted: false, ...demoHospital } }),
        prisma_1.prisma.emergencyRequest.groupBy({
            by: ["status"],
            _count: { _all: true },
            where: { isDeleted: false, ...demoRequest },
        }),
        prisma_1.prisma.emergencyRequest.groupBy({
            by: ["priority"],
            _count: { _all: true },
            where: {
                isDeleted: false,
                status: { notIn: ["COMPLETED", "CANCELLED"] },
                ...demoRequest,
            },
        }),
        prisma_1.prisma.emergencyRequest.count({
            where: {
                status: "COMPLETED",
                ...(isDemo ? { isDeleted: false, ...demoRequest } : {}),
            },
        }),
        prisma_1.prisma.payment.aggregate({
            where: {
                status: "PAID",
                ...(isDemo ? { emergencyRequest: { caller: { email: demoAccountPolicy_1.demoEmailFilter } } } : {}),
            },
            _sum: { amount: true },
        }),
        prisma_1.prisma.driverProfile.count({
            where: { verificationStatus: "PENDING", isDeleted: false, ...demoDriver },
        }),
    ]);
    return {
        totalUsers,
        totalDrivers,
        totalAmbulances,
        availableAmbulances,
        totalHospitals,
        totalCompletedTrips,
        totalRevenue: revenueAgg._sum.amount || 0,
        pendingDriverVerifications,
        requestsByStatus: requestsByStatus.map((r) => ({ status: r.status, count: r._count._all })),
        activeRequestsByPriority: requestsByPriority.map((r) => ({
            priority: r.priority,
            count: r._count._all,
        })),
    };
};
const getDispatchDashboard = async (query, isDemo = false) => {
    const { page, limit, skip } = (0, pagination_1.buildPagination)(query);
    const requestedWhere = {
        status: "REQUESTED",
        isDeleted: false,
        ...(isDemo ? { caller: { email: demoAccountPolicy_1.demoEmailFilter } } : {}),
    };
    const availableAmbulanceWhere = {
        status: "AVAILABLE",
        isDeleted: false,
        driver: {
            is: {
                isDeleted: false,
                availability: "AVAILABLE",
                verificationStatus: "APPROVED",
                user: {
                    is: {
                        status: "ACTIVE",
                        isDeleted: false,
                        ...(isDemo ? { email: demoAccountPolicy_1.demoEmailFilter } : {}),
                    },
                },
            },
        },
    };
    const [requests, totalRequests, availableAmbulances] = await Promise.all([
        prisma_1.prisma.emergencyRequest.findMany({
            where: requestedWhere,
            take: limit,
            skip,
            orderBy: { createdAt: "asc" },
            include: {
                caller: { select: { id: true, name: true, email: true, phone: true } },
            },
        }),
        prisma_1.prisma.emergencyRequest.count({ where: requestedWhere }),
        prisma_1.prisma.ambulance.findMany({
            where: availableAmbulanceWhere,
            orderBy: { createdAt: "asc" },
            include: {
                driver: {
                    include: {
                        user: { select: { id: true, name: true, email: true, phone: true } },
                    },
                },
                homeHospital: { select: { id: true, name: true, address: true } },
            },
        }),
    ]);
    return {
        requests,
        availableAmbulances,
        meta: (0, pagination_1.buildMeta)(page, limit, totalRequests),
    };
};
const assignAmbulance = (requestId, adminId, payload) => emergencyRequest_service_1.EmergencyRequestService.assignAmbulance(requestId, adminId, payload);
const getAuditLogs = async (query, isDemo = false) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = {};
    if (query.entityType)
        where.entityType = query.entityType;
    if (query.action)
        where.action = query.action;
    if (query.actorId)
        where.actorId = query.actorId;
    if (isDemo) {
        const [users, drivers, requests, ambulances, payments] = await Promise.all([
            prisma_1.prisma.user.findMany({ where: { email: demoAccountPolicy_1.demoEmailFilter }, select: { id: true } }),
            prisma_1.prisma.driverProfile.findMany({
                where: { user: { email: demoAccountPolicy_1.demoEmailFilter } },
                select: { id: true },
            }),
            prisma_1.prisma.emergencyRequest.findMany({
                where: { caller: { email: demoAccountPolicy_1.demoEmailFilter } },
                select: { id: true },
            }),
            prisma_1.prisma.ambulance.findMany({
                where: { driver: { is: { user: { is: { email: demoAccountPolicy_1.demoEmailFilter } } } } },
                select: { id: true },
            }),
            prisma_1.prisma.payment.findMany({
                where: { emergencyRequest: { caller: { email: demoAccountPolicy_1.demoEmailFilter } } },
                select: { id: true },
            }),
        ]);
        const demoEntityIds = [
            ...users.map(({ id }) => id),
            ...drivers.map(({ id }) => id),
            ...requests.map(({ id }) => id),
            ...ambulances.map(({ id }) => id),
            ...payments.map(({ id }) => id),
        ].filter((id) => id !== null);
        where.AND = [
            {
                OR: [
                    { actor: { is: { email: demoAccountPolicy_1.demoEmailFilter } } },
                    ...(demoEntityIds.length > 0 ? [{ entityId: { in: demoEntityIds } }] : []),
                ],
            },
        ];
    }
    const [logs, total] = await Promise.all([
        prisma_1.prisma.auditLog.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            include: { actor: { select: { id: true, name: true, email: true, phone: true, role: true } } },
        }),
        prisma_1.prisma.auditLog.count({ where }),
    ]);
    return { data: logs, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getAllUsers = async (query, isDemo = false) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = { isDeleted: false };
    if (isDemo)
        where.email = demoAccountPolicy_1.demoEmailFilter;
    if (query.role)
        where.role = query.role;
    if (query.status)
        where.status = query.status;
    if (query.searchTerm) {
        where.OR = [
            { name: { contains: query.searchTerm, mode: "insensitive" } },
            { email: { contains: query.searchTerm, mode: "insensitive" } },
        ];
    }
    const [users, total] = await Promise.all([
        prisma_1.prisma.user.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            omit: { password: true },
        }),
        prisma_1.prisma.user.count({ where }),
    ]);
    return { data: users, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const updateUserStatus = async (userId, status, adminId) => {
    const user = await prisma_1.prisma.user.findUnique({ where: { id: userId } });
    if (!user || user.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "User not found");
    }
    if (user.role === "ADMIN") {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "Admin accounts cannot be blocked through this endpoint");
    }
    const updated = await prisma_1.prisma.user.update({
        where: { id: userId },
        data: { status },
        omit: { password: true },
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "UPDATE",
        entityType: "User",
        entityId: userId,
        message: `User status changed to ${status}`,
    });
    return updated;
};
exports.AdminService = {
    getDashboardStats,
    getDispatchDashboard,
    assignAmbulance,
    getAuditLogs,
    getAllUsers,
    updateUserStatus,
};
//# sourceMappingURL=admin.service.js.map