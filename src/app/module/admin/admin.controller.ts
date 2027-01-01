import type { Request, Response } from "express";
import httpStatus from "http-status";
import type { RequestUser } from "../../middleware/checkAuth";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AdminService } from "./admin.service";

const getDashboardStats = catchAsync(async (_req: Request, res: Response) => {
	const result = await AdminService.getDashboardStats(_req.user?.isDemo ?? false);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Dashboard statistics fetched successfully",
		data: result,
	});
});

const getDispatchDashboard = catchAsync(async (req: Request, res: Response) => {
	const result = await AdminService.getDispatchDashboard(req.query, req.user?.isDemo ?? false);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Dispatch dashboard data fetched successfully",
		data: {
			requests: result.requests,
			availableAmbulances: result.availableAmbulances,
		},
		meta: result.meta,
	});
});

const assignAmbulance = catchAsync(async (req: Request, res: Response) => {
	const admin = req.user as RequestUser;
	const requestId = Array.isArray(req.params.requestId)
		? req.params.requestId[0]
		: req.params.requestId;

	if (!requestId) {
		throw new Error("Emergency request ID is required");
	}

	const result = await AdminService.assignAmbulance(requestId, admin.userId, req.body);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Ambulance assigned successfully",
		data: result,
	});
});

const getAuditLogs = catchAsync(async (req: Request, res: Response) => {
	const result = await AdminService.getAuditLogs(req.query, req.user?.isDemo ?? false);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Audit logs fetched successfully",
		data: result.data,
		meta: result.meta,
	});
});

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
	const result = await AdminService.getAllUsers(req.query, req.user?.isDemo ?? false);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Users fetched successfully",
		data: result.data,
		meta: result.meta,
	});
});

const updateUserStatus = catchAsync(async (req: Request, res: Response) => {
	const admin = req.user as RequestUser;
	const userId = Array.isArray(req.params.userId) ? req.params.userId[0] : req.params.userId;

	if (!userId) {
		throw new Error("User ID is required");
	}

	const result = await AdminService.updateUserStatus(userId, req.body.status, admin.userId);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "User status updated successfully",
		data: result,
	});
});

export const AdminController = {
	getDashboardStats,
	getDispatchDashboard,
	assignAmbulance,
	getAuditLogs,
	getAllUsers,
	updateUserStatus,
};
