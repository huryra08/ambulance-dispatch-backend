"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const admin_service_1 = require("./admin.service");
const getDashboardStats = (0, catchAsync_1.catchAsync)(async (_req, res) => {
    const result = await admin_service_1.AdminService.getDashboardStats(_req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Dashboard statistics fetched successfully",
        data: result,
    });
});
const getDispatchDashboard = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await admin_service_1.AdminService.getDispatchDashboard(req.query, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Dispatch dashboard data fetched successfully",
        data: {
            requests: result.requests,
            availableAmbulances: result.availableAmbulances,
        },
        meta: result.meta,
    });
});
const assignAmbulance = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const requestId = Array.isArray(req.params.requestId)
        ? req.params.requestId[0]
        : req.params.requestId;
    if (!requestId) {
        throw new Error("Emergency request ID is required");
    }
    const result = await admin_service_1.AdminService.assignAmbulance(requestId, admin.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Ambulance assigned successfully",
        data: result,
    });
});
const getAuditLogs = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await admin_service_1.AdminService.getAuditLogs(req.query, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Audit logs fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getAllUsers = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await admin_service_1.AdminService.getAllUsers(req.query, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Users fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const updateUserStatus = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const userId = Array.isArray(req.params.userId) ? req.params.userId[0] : req.params.userId;
    if (!userId) {
        throw new Error("User ID is required");
    }
    const result = await admin_service_1.AdminService.updateUserStatus(userId, req.body.status, admin.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "User status updated successfully",
        data: result,
    });
});
exports.AdminController = {
    getDashboardStats,
    getDispatchDashboard,
    assignAmbulance,
    getAuditLogs,
    getAllUsers,
    updateUserStatus,
};
//# sourceMappingURL=admin.controller.js.map