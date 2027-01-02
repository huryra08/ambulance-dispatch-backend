"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const http_status_1 = __importDefault(require("http-status"));
const config_1 = __importDefault(require("../../config"));
const auditLog_1 = require("../../lib/auditLog");
const notify_1 = require("../../lib/notify");
const prisma_1 = require("../../lib/prisma");
const AppError_1 = require("../../utils/AppError");
const pagination_1 = require("../../utils/pagination");
const enums_1 = require("../../../../prisma/generated/prisma/enums");
const cloudinary_1 = require("../../lib/cloudinary");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
/**
 * ADMIN creates a driver account: a User (role=DRIVER) plus its
 * DriverProfile, in a single transaction.
 */
const createDriver = async (payload) => {
    const email = payload.email.trim().toLowerCase();
    const existingUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new AppError_1.AppError(http_status_1.default.CONFLICT, "A user with this email already exists");
    }
    const existingLicense = await prisma_1.prisma.driverProfile.findUnique({
        where: { licenseNumber: payload.licenseNumber },
    });
    if (existingLicense) {
        throw new AppError_1.AppError(http_status_1.default.CONFLICT, "This license number is already registered");
    }
    const hashedPassword = await bcryptjs_1.default.hash(payload.password, Number(config_1.default.bcrypt_salt_rounds));
    const driver = await prisma_1.prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
            data: {
                name: payload.name,
                email,
                phone: payload.phone,
                password: hashedPassword,
                role: enums_1.Role.DRIVER,
                status: enums_1.UserStatus.ACTIVE,
                emailVerified: true,
                authProvider: enums_1.AuthProvider.CREDENTIAL,
            },
        });
        return tx.driverProfile.create({
            data: {
                userId: user.id,
                licenseNumber: payload.licenseNumber,
                yearsOfExperience: payload.yearsOfExperience ?? 0,
            },
            include: { user: { omit: { password: true } } },
        });
    });
    await (0, notify_1.createNotification)({
        userId: driver.userId,
        type: "DRIVER_VERIFICATION",
        title: "Driver account created",
        message: "Your account is awaiting admin verification. You'll be able to go online after approval.",
    });
    await (0, auditLog_1.writeAuditLog)({
        action: "CREATE",
        entityType: "DriverProfile",
        entityId: driver.id,
        message: `Driver account created for ${email}`,
    });
    return driver;
};
const getAllDrivers = async (query, isDemo = false) => {
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_1.buildPagination)(query);
    const where = { isDeleted: false };
    if (isDemo)
        where.user = { email: demoAccountPolicy_1.demoEmailFilter };
    if (query.verificationStatus) {
        where.verificationStatus = query.verificationStatus;
    }
    if (query.availability) {
        where.availability = query.availability;
    }
    if (query.searchTerm) {
        where.OR = [
            { licenseNumber: { contains: query.searchTerm, mode: "insensitive" } },
            { user: { name: { contains: query.searchTerm, mode: "insensitive" } } },
            { user: { email: { contains: query.searchTerm, mode: "insensitive" } } },
        ];
    }
    const [drivers, total] = await Promise.all([
        prisma_1.prisma.driverProfile.findMany({
            where,
            take: limit,
            skip,
            orderBy: { [sortBy]: sortOrder },
            include: { user: { omit: { password: true } }, ambulance: true },
        }),
        prisma_1.prisma.driverProfile.count({ where }),
    ]);
    return { data: drivers, meta: (0, pagination_1.buildMeta)(page, limit, total) };
};
const getSingleDriver = async (driverId, isDemo = false) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({
        where: {
            id: driverId,
            ...(isDemo ? { user: { email: demoAccountPolicy_1.demoEmailFilter } } : {}),
        },
        include: { user: { omit: { password: true } }, ambulance: true },
    });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver not found");
    }
    return driver;
};
const getMyDriverProfile = async (userId) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({
        where: { userId },
        include: { user: { omit: { password: true } }, ambulance: true },
    });
    if (!driver) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver profile not found");
    }
    return driver;
};
const updateDriver = async (driverId, payload) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { id: driverId } });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver not found");
    }
    return prisma_1.prisma.driverProfile.update({
        where: { id: driverId },
        data: payload,
        include: { user: { omit: { password: true } } },
    });
};
const verifyDriver = async (driverId, adminId, payload) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({
        where: { id: driverId },
        include: { user: true },
    });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver not found");
    }
    const updated = await prisma_1.prisma.driverProfile.update({
        where: { id: driverId },
        data: {
            verificationStatus: payload.verificationStatus,
            rejectionReason: payload.verificationStatus === "REJECTED" ? payload.rejectionReason : null,
            reviewedById: adminId,
            reviewedAt: new Date(),
        },
    });
    await (0, notify_1.createNotification)({
        userId: driver.userId,
        type: "DRIVER_VERIFICATION",
        title: `Driver application ${payload.verificationStatus.toLowerCase()}`,
        message: payload.verificationStatus === "APPROVED"
            ? "Your driver application has been approved. You can now go online."
            : `Your driver application was rejected. Reason: ${payload.rejectionReason || "N/A"}`,
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "STATUS_CHANGE",
        entityType: "DriverProfile",
        entityId: driverId,
        message: `Driver verification set to ${payload.verificationStatus}`,
    });
    return updated;
};
const updateMyAvailability = async (userId, payload) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { userId } });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver profile not found");
    }
    if (driver.verificationStatus !== "APPROVED") {
        throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, "Driver is not yet verified by admin");
    }
    const hasActiveTrip = await prisma_1.prisma.emergencyRequest.findFirst({
        where: {
            driverId: driver.id,
            isDeleted: false,
            status: {
                notIn: ["COMPLETED", "CANCELLED"],
            },
        },
        select: { id: true },
    });
    if (driver.availability === "ON_TRIP" && hasActiveTrip && payload.availability !== "ON_TRIP") {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "Cannot change availability while on an active trip");
    }
    return prisma_1.prisma.driverProfile.update({
        where: { userId },
        data: { availability: payload.availability },
    });
};
const updateMyLocation = async (userId, payload) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { userId }, include: { ambulance: true } });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver profile not found");
    }
    await prisma_1.prisma.driverProfile.update({
        where: { userId },
        data: { currentLat: payload.lat, currentLng: payload.lng, locationUpdatedAt: new Date() },
    });
    if (driver.ambulance) {
        await prisma_1.prisma.ambulance.update({
            where: { id: driver.ambulance.id },
            data: { currentLat: payload.lat, currentLng: payload.lng, locationUpdatedAt: new Date() },
        });
    }
    return { lat: payload.lat, lng: payload.lng };
};
const softDeleteDriver = async (driverId, adminId) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { id: driverId } });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver not found");
    }
    const updated = await prisma_1.prisma.driverProfile.update({
        where: { id: driverId },
        data: { isDeleted: true, deletedAt: new Date(), availability: "OFFLINE" },
    });
    await prisma_1.prisma.user.update({
        where: { id: driver.userId },
        data: { isDeleted: true, deletedAt: new Date(), status: enums_1.UserStatus.DELETED },
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: adminId,
        action: "DELETE",
        entityType: "DriverProfile",
        entityId: driverId,
        message: "Driver soft-deleted",
    });
    return updated;
};
const updateMyLicensePhoto = async (userId, file) => {
    if (!file) {
        throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, "No image file was uploaded");
    }
    const driver = await prisma_1.prisma.driverProfile.findUnique({ where: { userId } });
    if (!driver || driver.isDeleted) {
        throw new AppError_1.AppError(http_status_1.default.NOT_FOUND, "Driver profile not found");
    }
    const uploadResult = await (0, cloudinary_1.uploadBufferToCloudinary)(file.buffer, {
        folder: "ambulance-dispatch/license-photos",
        publicId: driver.id,
    });
    const previousLicensePhoto = driver.licensePhoto;
    if (previousLicensePhoto) {
        const oldPublicId = (0, cloudinary_1.extractPublicIdFromUrl)(previousLicensePhoto);
        if (oldPublicId && oldPublicId !== uploadResult.public_id) {
            await (0, cloudinary_1.deleteFromCloudinary)(oldPublicId);
        }
    }
    // Re-uploading a license photo re-opens verification: an admin should
    // review the new document before the driver counts as verified again.
    const updated = await prisma_1.prisma.driverProfile.update({
        where: { userId },
        data: {
            licensePhoto: uploadResult.secure_url,
            verificationStatus: "PENDING",
            rejectionReason: null,
        },
        include: { user: { omit: { password: true } } },
    });
    await (0, auditLog_1.writeAuditLog)({
        actorId: userId,
        action: "UPDATE",
        entityType: "DriverProfile",
        entityId: driver.id,
        message: "Driver uploaded a new license photo; verification reset to PENDING",
    });
    return updated;
};
exports.DriverService = {
    createDriver,
    getAllDrivers,
    getSingleDriver,
    getMyDriverProfile,
    updateDriver,
    verifyDriver,
    updateMyAvailability,
    updateMyLocation,
    softDeleteDriver,
    updateMyLicensePhoto,
};
//# sourceMappingURL=driver.service.js.map