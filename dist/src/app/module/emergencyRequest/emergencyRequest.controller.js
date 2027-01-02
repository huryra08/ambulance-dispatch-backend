"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmergencyRequestController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const emergencyRequest_service_1 = require("./emergencyRequest.service");
const createRequest = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await emergencyRequest_service_1.EmergencyRequestService.createRequest(user.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        message: "Emergency request submitted. Help is on the way.",
        data: result,
    });
});
const getAllRequests = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await emergencyRequest_service_1.EmergencyRequestService.getAllRequests(req.query, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Emergency requests fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getMyRequests = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await emergencyRequest_service_1.EmergencyRequestService.getMyRequests(user.userId, req.query);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Your requests fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getDriverAssignedRequests = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await emergencyRequest_service_1.EmergencyRequestService.getDriverAssignedRequests(user.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Assigned requests fetched successfully",
        data: result,
    });
});
const getSingleRequest = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
    if (!requestId) {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Invalid request ID",
            data: null,
        });
    }
    const result = await emergencyRequest_service_1.EmergencyRequestService.getSingleRequest(requestId, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Emergency request fetched successfully",
        data: result,
    });
});
const assignAmbulance = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
    if (!requestId) {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Invalid request ID",
            data: null,
        });
    }
    const result = await emergencyRequest_service_1.EmergencyRequestService.assignAmbulance(requestId, admin.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Ambulance dispatched successfully",
        data: result,
    });
});
const updateStatus = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
    if (!requestId) {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Invalid request ID",
            data: null,
        });
    }
    const result = await emergencyRequest_service_1.EmergencyRequestService.updateStatus(requestId, user, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Request status updated successfully",
        data: result,
    });
});
const updateDestination = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
    if (!requestId) {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Invalid request ID",
            data: null,
        });
    }
    const result = await emergencyRequest_service_1.EmergencyRequestService.updateDestination(requestId, user.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Hospital destination updated successfully",
        data: result,
    });
});
const cancelRequest = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
    if (!requestId) {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Invalid request ID",
            data: null,
        });
    }
    const result = await emergencyRequest_service_1.EmergencyRequestService.cancelRequest(requestId, user, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Request cancelled successfully",
        data: result,
    });
});
exports.EmergencyRequestController = {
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
//# sourceMappingURL=emergencyRequest.controller.js.map