"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmergencyRequestService = void 0;
const http_status_1 = __importDefault(require("http-status"));
//import type { Prisma, RequestStatus } from "../../../generated/prisma";
const auditLog_1 = require("../../lib/auditLog");
const notify_1 = require("../../lib/notify");
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const pagination_1 = require("../../utils/pagination");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const INCLUDE = {
    caller: { select: { id: true, name: true, email: true, phone: true } },
    driver: { include: { user: { select: { id: true, name: true, email: true, phone: true } } } },
    ambulance: true,
    hospital: true,
    payment: true,
};
const ALLOWED_TRANSITIONS = {
    ASSIGNED: ["DRIVER_EN_ROUTE"],
    DRIVER_EN_ROUTE: ["ARRIVED_AT_PICKUP"],
    ARRIVED_AT_PICKUP: ["PATIENT_ONBOARD"],
    PATIENT_ONBOARD: ["EN_ROUTE_TO_HOSPITAL"],
    EN_ROUTE_TO_HOSPITAL: ["ARRIVED_AT_HOSPITAL"],
    ARRIVED_AT_HOSPITAL: ["COMPLETED"],
};
const TIMESTAMP_FIELD_BY_STATUS = {
    DRIVER_EN_ROUTE: "driverEnRouteAt",
    ARRIVED_AT_PICKUP: "arrivedAtPickupAt",
    PATIENT_ONBOARD: "patientOnboardAt",
    EN_ROUTE_TO_HOSPITAL: "enRouteToHospitalAt",
    ARRIVED_AT_HOSPITAL: "arrivedAtHospitalAt",
    COMPLETED: "completedAt",
};
const createRequest = async (callerId, payload) => {
    const request = await prisma_1.prisma.emergencyRequest.create({
        data: { callerId, ...payload },
        include: INCLUDE,
    });
    await (0, notify_1.createAdminNotifications)({
        type: "REQUEST_CREATED",
        title: "New emergency request",
        message: `Emergency request #${request.id} needs dispatch.`,
        meta: { emergencyRequestId: request.id },
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: callerId,
        action: "CREATE",
        entityType: "EmergencyRequest",
        entityId: request.id,
        message: `Emergency request created (priority: ${request.priority})`,
    });
    return request;
};
const getAllRequests = async (query, isDemo = false) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = { isDeleted: false };
    if (isDemo)
        where.caller = { email: demoAccountPolicy_1.demoEmailFilter };
    if (query.status)
        where.status = query.status;
    if (query.priority)
        where.priority = query.priority;
    if (query.searchTerm) {
        where.OR = [
            { patientName: { contains: query.searchTerm, mode: "insensitive" } },
            { patientPhone: { contains: query.searchTerm, mode: "insensitive" } },
            { pickupAddress: { contains: query.searchTerm, mode: "insensitive" } },
        ];
    }
    const [requests, total] = await Promise.all([
        prisma_1.prisma.emergencyRequest.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            include: INCLUDE,
        }),
        prisma_1.prisma.emergencyRequest.count({ where }),
    ]);
    return { data: requests, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getMyRequests = async (callerId, query) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = { callerId, isDeleted: false };
    if (query.status)
        where.status = query.status;
    const [requests, total] = await Promise.all([
        prisma_1.prisma.emergencyRequest.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            include: INCLUDE,
        }),
        prisma_1.prisma.emergencyRequest.count({ where }),
    ]);
    return { data: requests, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getDriverAssignedRequests = async (userId) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { userId } });
    if (!driver)
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver profile not found");
    return prisma_1.prisma.emergencyRequest.findMany({
        where: {
            driverId: driver.id,
            status: { notIn: ["COMPLETED", "CANCELLED"] },
            isDeleted: false,
        },
        orderBy: { createdAt: "desc" },
        include: INCLUDE,
    });
};
const getSingleRequest = async (id, isDemo = false) => {
    const request = await prisma_1.prisma.emergencyRequest.findFirst({
        where: { id, ...(isDemo ? { caller: { email: demoAccountPolicy_1.demoEmailFilter } } : {}) },
        include: INCLUDE,
    });
    if (!request || request.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Emergency request not found");
    }
    return request;
};
const assignAmbulance = async (requestId, adminId, payload) => {
    const result = await prisma_1.prisma.$transaction(async (tx) => {
        const ambulance = await tx.ambulance.findUnique({
            where: { id: payload.ambulanceId },
            include: { driver: { include: { user: true } } },
        });
        if (!ambulance || ambulance.isDeleted) {
            throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Ambulance not found");
        }
        if (!ambulance.driver) {
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Ambulance has no driver assigned to it");
        }
        if (ambulance.status !== "AVAILABLE") {
            throw new AppError_1.AppError(http_status_1.default.CONFLICT, "Ambulance is not available for dispatch");
        }
        if (ambulance.driver.isDeleted ||
            ambulance.driver.availability !== "AVAILABLE" ||
            ambulance.driver.verificationStatus !== "APPROVED" ||
            ambulance.driver.user.isDeleted ||
            ambulance.driver.user.status !== "ACTIVE") {
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Ambulance must have an active, approved, available driver");
        }
        const requestUpdate = await tx.emergencyRequest.updateMany({
            where: { id: requestId, status: "REQUESTED", isDeleted: false },
            data: {
                status: "ASSIGNED",
                ambulanceId: ambulance.id,
                driverId: ambulance.driver.id,
                assignedById: adminId,
                assignedAt: new Date(),
            },
        });
        if (requestUpdate.count === 0) {
            throw new AppError_1.AppError(http_status_1.default.CONFLICT, "This request is no longer awaiting dispatch (already assigned or cancelled)");
        }
        const ambulanceUpdate = await tx.ambulance.updateMany({
            where: { id: ambulance.id, status: "AVAILABLE" },
            data: { status: "ON_TRIP" },
        });
        if (ambulanceUpdate.count === 0) {
            throw new AppError_1.AppError(http_status_1.default.CONFLICT, "This ambulance was just claimed by another dispatch. Please pick another one.");
        }
        const driverUpdate = await tx.driverProfile.updateMany({
            where: { id: ambulance.driver.id, availability: "AVAILABLE" },
            data: { availability: "ON_TRIP" },
        });
        if (driverUpdate.count === 0) {
            throw new AppError_1.AppError(http_status_1.default.CONFLICT, "This driver was just assigned elsewhere. Please pick another ambulance.");
        }
        return tx.emergencyRequest.findUniqueOrThrow({ where: { id: requestId }, include: INCLUDE });
    });
    await (0, notify_1.createNotification)({
        userId: result.callerId,
        type: "REQUEST_ASSIGNED",
        title: "Ambulance dispatched",
        message: `Ambulance ${result.ambulance?.plateNumber} is on the way to ${result.pickupAddress}.`,
    });
    if (result.driver) {
        await (0, notify_1.createNotification)({
            userId: result.driver.userId,
            type: "REQUEST_ASSIGNED",
            title: "New trip assigned",
            message: `You have been assigned to emergency request #${result.id}.`,
        });
    }
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "ASSIGN",
        entityType: "EmergencyRequest",
        entityId: requestId,
        message: `Ambulance ${result.ambulance?.plateNumber} dispatched to request`,
        meta: { ambulanceId: payload.ambulanceId },
    });
    return result;
};
const updateStatus = async (requestId, actor, payload) => {
    const request = await prisma_1.prisma.emergencyRequest.findUnique({
        where: { id: requestId },
        include: { driver: true },
    });
    if (!request || request.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Emergency request not found");
    }
    if (actor.role === "DRIVER") {
        const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { userId: actor.userId } });
        if (!driver || request.driverId !== driver.id) {
            throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "You are not assigned to this request");
        }
    }
    const allowedNext = ALLOWED_TRANSITIONS[request.status] || [];
    if (!allowedNext.includes(payload.status)) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, `Cannot move request from ${request.status} to ${payload.status}`);
    }
    if (payload.status === "EN_ROUTE_TO_HOSPITAL" && !payload.hospitalId) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "hospitalId is required when moving to EN_ROUTE_TO_HOSPITAL (hospital selection step)");
    }
    const timestampField = TIMESTAMP_FIELD_BY_STATUS[payload.status];
    const data = {
        status: payload.status,
        ...(timestampField ? { [timestampField]: new Date() } : {}),
        ...(payload.hospitalId ? { hospitalId: payload.hospitalId } : {}),
        ...(payload.distanceKm !== undefined ? { distanceKm: payload.distanceKm } : {}),
        ...(payload.fareAmount !== undefined ? { fareAmount: payload.fareAmount } : {}),
    };
    const updated = await prisma_1.prisma.$transaction(async (tx) => {
        const result = await tx.emergencyRequest.update({ where: { id: requestId }, data, include: INCLUDE });
        if (payload.status === "COMPLETED") {
            const fare = payload.fareAmount ?? result.fareAmount ?? 500;
            await Promise.all([
                result.ambulanceId
                    ? tx.ambulance.update({
                        where: { id: result.ambulanceId },
                        data: { status: "AVAILABLE" },
                    })
                    : Promise.resolve(),
                result.driverId
                    ? tx.driverProfile.update({
                        where: { id: result.driverId },
                        data: { availability: "AVAILABLE" },
                    })
                    : Promise.resolve(),
                tx.payment.upsert({
                    where: { emergencyRequestId: result.id },
                    update: {},
                    create: {
                        emergencyRequestId: result.id,
                        merchantInvoiceNumber: result.id,
                        amount: fare,
                        gateway: "BKASH",
                        status: "PENDING",
                    },
                }),
            ]);
        }
        return result;
    }, { maxWait: 10_000, timeout: 20_000 });
    await Promise.allSettled([
        (0, notify_1.createNotification)({
            userId: updated.callerId,
            type: "REQUEST_STATUS_UPDATED",
            title: "Trip update",
            message: `Your emergency request status is now: ${updated.status.replaceAll("_", " ")}`,
        }),
        (0, auditLog_1.writeAuditLog)({
            actorId: actor.userId,
            action: "STATUS_CHANGE",
            entityType: "EmergencyRequest",
            entityId: requestId,
            message: `Status changed from ${request.status} to ${payload.status}`,
        }),
    ]);
    return updated;
};
const updateDestination = async (requestId, driverUserId, payload) => {
    const updated = await prisma_1.prisma.$transaction(async (tx) => {
        const driver = await tx.driverProfile.findUnique({ where: { userId: driverUserId } });
        if (!driver || driver.isDeleted) {
            throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver profile not found");
        }
        const request = await tx.emergencyRequest.findUnique({ where: { id: requestId } });
        if (!request || request.isDeleted) {
            throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Emergency request not found");
        }
        if (request.driverId !== driver.id) {
            throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "You are not assigned to this request");
        }
        const destinationStatuses = [
            "PATIENT_ONBOARD",
            "EN_ROUTE_TO_HOSPITAL",
            "ARRIVED_AT_HOSPITAL",
        ];
        if (!destinationStatuses.includes(request.status)) {
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, `Cannot change the hospital destination when request status is ${request.status}`);
        }
        let hospitalId;
        if ("newHospital" in payload && payload.newHospital) {
            const hospital = await tx.hospital.create({
                data: {
                    ...payload.newHospital,
                    isActive: false,
                },
            });
            hospitalId = hospital.id;
        }
        else if ("hospitalId" in payload && payload.hospitalId) {
            const hospital = await tx.hospital.findUnique({ where: { id: payload.hospitalId } });
            if (!hospital || hospital.isDeleted || !hospital.isActive) {
                throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Active hospital not found");
            }
            hospitalId = hospital.id;
        }
        else {
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Provide hospitalId or newHospital details");
        }
        const requestUpdate = await tx.emergencyRequest.updateMany({
            where: {
                id: requestId,
                driverId: driver.id,
                status: request.status,
                isDeleted: false,
            },
            data: { hospitalId },
        });
        if (requestUpdate.count === 0) {
            throw new AppError_1.AppError(http_status_1.default.CONFLICT, "Request changed while updating destination; please retry");
        }
        return tx.emergencyRequest.findUniqueOrThrow({ where: { id: requestId }, include: INCLUDE });
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: driverUserId,
        action: "UPDATE",
        entityType: "EmergencyRequest",
        entityId: requestId,
        message: `Hospital destination changed to "${updated.hospital?.name}"`,
        meta: { hospitalId: updated.hospitalId },
    });
    if ("newHospital" in payload && payload.newHospital && updated.hospital) {
        await (0, auditLog_1.writeAuditLog)({
            actorId: driverUserId,
            action: "CREATE",
            entityType: "Hospital",
            entityId: updated.hospital.id,
            message: `Hospital "${updated.hospital.name}" submitted for admin approval`,
            meta: { emergencyRequestId: requestId, isActive: false },
        });
    }
    await (0, notify_1.createNotification)({
        userId: updated.callerId,
        type: "REQUEST_STATUS_UPDATED",
        title: "Hospital destination updated",
        message: `The destination for your emergency request is now ${updated.hospital?.name}.`,
        meta: { emergencyRequestId: requestId, hospitalId: updated.hospitalId },
    });
    return updated;
};
const cancelRequest = async (requestId, actor, payload) => {
    const request = await prisma_1.prisma.emergencyRequest.findUnique({ where: { id: requestId } });
    if (!request || request.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Emergency request not found");
    }
    if (["COMPLETED", "CANCELLED"].includes(request.status)) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, `Cannot cancel a request that is already ${request.status}`);
    }
    if (actor.role === "USER" && request.callerId !== actor.userId) {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "You can only cancel your own requests");
    }
    const updated = await prisma_1.prisma.$transaction(async (tx) => {
        const result = await tx.emergencyRequest.update({
            where: { id: requestId },
            data: {
                status: "CANCELLED",
                cancelledById: actor.userId,
                cancelReason: payload.cancelReason,
                cancelledAt: new Date(),
            },
            include: INCLUDE,
        });
        if (result.ambulanceId) {
            await tx.ambulance.update({ where: { id: result.ambulanceId }, data: { status: "AVAILABLE" } });
        }
        if (result.driverId) {
            await tx.driverProfile.update({ where: { id: result.driverId }, data: { availability: "AVAILABLE" } });
        }
        return result;
    });
    await (0, notify_1.createNotification)({
        userId: updated.callerId,
        type: "REQUEST_CANCELLED",
        title: "Request cancelled",
        message: `Emergency request #${updated.id} was cancelled. Reason: ${payload.cancelReason}`,
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: actor.userId,
        action: "STATUS_CHANGE",
        entityType: "EmergencyRequest",
        entityId: requestId,
        message: `Request cancelled: ${payload.cancelReason}`,
    });
    return updated;
};
exports.EmergencyRequestService = {
    createRequest,
    getAllRequests,
    getMyRequests,
    getDriverAssignedRequests,
    getSingleRequest,
    assignAmbulance,
    updateStatus,
    updateDestination,
    cancelRequest,
};
//# sourceMappingURL=emergencyRequest.service.js.map