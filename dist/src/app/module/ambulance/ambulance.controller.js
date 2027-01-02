"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmbulanceController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const ambulance_service_1 = require("./ambulance.service");
const createAmbulance = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const result = await ambulance_service_1.AmbulanceService.createAmbulance(req.body, admin.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        message: "Ambulance added to fleet successfully",
        data: result,
    });
});
const getAllAmbulances = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await ambulance_service_1.AmbulanceService.getAllAmbulances(req.query, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Ambulances fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getSingleAmbulance = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const ambulanceId = req.params.ambulanceId;
    const result = await ambulance_service_1.AmbulanceService.getSingleAmbulance(ambulanceId, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Ambulance fetched successfully",
        data: result,
    });
});
const updateAmbulance = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const ambulanceId = req.params.ambulanceId;
    const result = await ambulance_service_1.AmbulanceService.updateAmbulance(ambulanceId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Ambulance updated successfully",
        data: result,
    });
});
const softDeleteAmbulance = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const ambulanceId = req.params.ambulanceId;
    const result = await ambulance_service_1.AmbulanceService.softDeleteAmbulance(ambulanceId, admin.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Ambulance removed successfully",
        data: result,
    });
});
exports.AmbulanceController = {
    createAmbulance,
    getAllAmbulances,
    getSingleAmbulance,
    updateAmbulance,
    softDeleteAmbulance,
};
//# sourceMappingURL=ambulance.controller.js.map