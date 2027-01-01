import httpStatus from "http-status";
//import type { Prisma, UserStatus } from "../../../generated/prisma";
import { writeAuditLog } from "../../lib/auditLog";
import { prisma } from "../../lib/prisma";
import type { IQuery } from "../../interfaces";
import { AppError } from "../../utils/AppError";
import { buildMeta, buildPagination } from "../../utils/pagination";
import { Prisma, UserStatus } from "../../../../prisma/generated/prisma/client";
import { EmergencyRequestService } from "../emergencyRequest/emergencyRequest.service";
import type { IAssignAmbulancePayload } from "../emergencyRequest/emergencyRequest.interface";
import { demoEmailFilter } from "../../middleware/demoAccountPolicy";

const getDashboardStats = async (isDemo = false) => {
	const demoUser = isDemo ? { email: demoEmailFilter } : {};
	const demoRequest = isDemo ? { caller: { email: demoEmailFilter } } : {};
	const demoDriver = isDemo ? { user: { email: demoEmailFilter } } : {};
	const demoAmbulance = isDemo
		? { driver: { is: { user: { is: { email: demoEmailFilter } } } } }
		: {};
	const demoHospital = isDemo
		? {
				OR: [
					{ emergencyRequests: { some: { caller: { email: demoEmailFilter } } } },
					{ ambulances: { some: { driver: { is: { user: { is: { email: demoEmailFilter } } } } } } },
				],
			}
		: {};
	const [
		totalUsers,
		totalDrivers,
		totalAmbulances,
		availableAmbulances,
		totalHospitals,
		requestsByStatus,
		requestsByPriority,
		totalCompletedTrips,
		revenueAgg,
		pendingDriverVerifications,
	] = await Promise.all([
		prisma.user.count({ where: { role: "USER", isDeleted: false, ...demoUser } }),
		prisma.user.count({ where: { role: "DRIVER", isDeleted: false, ...demoUser } }),
		prisma.ambulance.count({ where: { isDeleted: false, ...demoAmbulance } }),
		prisma.ambulance.count({ where: { isDeleted: false, status: "AVAILABLE", ...demoAmbulance } }),
		prisma.hospital.count({ where: { isDeleted: false, ...demoHospital } }),
		prisma.emergencyRequest.groupBy({
			by: ["status"],
			_count: { _all: true },
			where: { isDeleted: false, ...demoRequest },
		}),
		prisma.emergencyRequest.groupBy({
			by: ["priority"],
			_count: { _all: true },
			where: {
				isDeleted: false,
				status: { notIn: ["COMPLETED", "CANCELLED"] },
				...demoRequest,
			},
		}),
		prisma.emergencyRequest.count({
			where: {
				status: "COMPLETED",
				...(isDemo ? { isDeleted: false, ...demoRequest } : {}),
			},
		}),
		prisma.payment.aggregate({
			where: {
				status: "PAID",
				...(isDemo ? { emergencyRequest: { caller: { email: demoEmailFilter } } } : {}),
			},
			_sum: { amount: true },
		}),
		prisma.driverProfile.count({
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

const getDispatchDashboard = async (query: IQuery, isDemo = false) => {
	const { page, limit, skip } = buildPagination(query);
	const requestedWhere: Prisma.EmergencyRequestWhereInput = {
		status: "REQUESTED",
		isDeleted: false,
		...(isDemo ? { caller: { email: demoEmailFilter } } : {}),
	};
	const availableAmbulanceWhere: Prisma.AmbulanceWhereInput = {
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
						...(isDemo ? { email: demoEmailFilter } : {}),
					},
				},
			},
		},
	};

	const [requests, totalRequests, availableAmbulances] = await Promise.all([
		prisma.emergencyRequest.findMany({
			where: requestedWhere,
			take: limit,
			skip,
			orderBy: { createdAt: "asc" },
			include: {
				caller: { select: { id: true, name: true, email: true, phone: true } },
			},
		}),
		prisma.emergencyRequest.count({ where: requestedWhere }),
		prisma.ambulance.findMany({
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
		meta: buildMeta(page, limit, totalRequests),
	};
};

const assignAmbulance = (
	requestId: string,
	adminId: string,
	payload: IAssignAmbulancePayload,
) => EmergencyRequestService.assignAmbulance(requestId, adminId, payload);

const getAuditLogs = async (query: IQuery, isDemo = false) => {
	const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);

	const where: Prisma.AuditLogWhereInput = {};
	if (query.entityType) where.entityType = query.entityType as string;
	if (query.action) where.action = query.action as any;
	if (query.actorId) where.actorId = query.actorId as string;
	if (isDemo) {
		const [users, drivers, requests, ambulances, payments] = await Promise.all([
			prisma.user.findMany({ where: { email: demoEmailFilter }, select: { id: true } }),
			prisma.driverProfile.findMany({
				where: { user: { email: demoEmailFilter } },
				select: { id: true },
			}),
			prisma.emergencyRequest.findMany({
				where: { caller: { email: demoEmailFilter } },
				select: { id: true },
			}),
			prisma.ambulance.findMany({
				where: { driver: { is: { user: { is: { email: demoEmailFilter } } } } },
				select: { id: true },
			}),
			prisma.payment.findMany({
				where: { emergencyRequest: { caller: { email: demoEmailFilter } } },
				select: { id: true },
			}),
		]);
		const demoEntityIds = [
			...users.map(({ id }) => id),
			...drivers.map(({ id }) => id),
			...requests.map(({ id }) => id),
			...ambulances.map(({ id }) => id),
			...payments.map(({ id }) => id),
		].filter((id): id is string => id !== null);
		where.AND = [
			{
				OR: [
					{ actor: { is: { email: demoEmailFilter } } },
					...(demoEntityIds.length > 0 ? [{ entityId: { in: demoEntityIds } }] : []),
				],
			},
		];
	}

	const [logs, total] = await Promise.all([
		prisma.auditLog.findMany({
			where,
			take: limit,
			skip,
			orderBy: { [sortBy]: sortOrder },
			include: { actor: { select: { id: true, name: true, email: true, phone: true, role: true } } },
		}),
		prisma.auditLog.count({ where }),
	]);

	return { data: logs, meta: buildMeta(page, limit, total) };
};

const getAllUsers = async (query: IQuery, isDemo = false) => {
	const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);

	const where: Prisma.UserWhereInput = { isDeleted: false };
	if (isDemo) where.email = demoEmailFilter;
	if (query.role) where.role = query.role as any;
	if (query.status) where.status = query.status as any;
	if (query.searchTerm) {
		where.OR = [
			{ name: { contains: query.searchTerm as string, mode: "insensitive" } },
			{ email: { contains: query.searchTerm as string, mode: "insensitive" } },
		];
	}

	const [users, total] = await Promise.all([
		prisma.user.findMany({
			where,
			take: limit,
			skip,
			orderBy: { [sortBy]: sortOrder },
			omit: { password: true },
		}),
		prisma.user.count({ where }),
	]);

	return { data: users, meta: buildMeta(page, limit, total) };
};

const updateUserStatus = async (userId: string, status: UserStatus, adminId: string) => {
	const user = await prisma.user.findUnique({ where: { id: userId } });
	if (!user || user.isDeleted) {
		throw new AppError(httpStatus.NOT_FOUND, "User not found");
	}
	if (user.role === "ADMIN") {
		throw new AppError(httpStatus.FORBIDDEN, "Admin accounts cannot be blocked through this endpoint");
	}

	const updated = await prisma.user.update({
		where: { id: userId },
		data: { status },
		omit: { password: true },
	});

	await writeAuditLog({
		actorId: adminId,
		action: "UPDATE",
		entityType: "User",
		entityId: userId,
		message: `User status changed to ${status}`,
	});

	return updated;
};

export const AdminService = {
	getDashboardStats,
	getDispatchDashboard,
	assignAmbulance,
	getAuditLogs,
	getAllUsers,
	updateUserStatus,
};
