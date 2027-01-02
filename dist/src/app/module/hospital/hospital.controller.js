"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HospitalController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const hospital_service_1 = require("./hospital.service");
const createHospital = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const result = await hospital_service_1.HospitalService.createHospital(req.body, admin.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        message: "Hospital added successfully",
        data: result,
    });
});
const getAllHospitals = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await hospital_service_1.HospitalService.getAllHospitals(req.query, req.user?.role === "DRIVER", req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Hospitals fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getActiveHospitals = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await hospital_service_1.HospitalService.getAllHospitals(req.query, true, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Hospitals fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getSingleHospital = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const hospitalId = Array.isArray(req.params.hospitalId)
        ? req.params.hospitalId[0]
        : req.params.hospitalId;
    const result = await hospital_service_1.HospitalService.getSingleHospital(hospitalId, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Hospital fetched successfully",
        data: result,
    });
});
const updateHospital = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const hospitalId = Array.isArray(req.params.hospitalId)
        ? req.params.hospitalId[0]
        : req.params.hospitalId;
    const result = await hospital_service_1.HospitalService.updateHospital(hospitalId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Hospital updated successfully",
        data: result,
    });
});
const softDeleteHospital = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const hospitalId = Array.isArray(req.params.hospitalId)
        ? req.params.hospitalId[0]
        : req.params.hospitalId;
    const result = await hospital_service_1.HospitalService.softDeleteHospital(hospitalId, admin.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Hospital removed successfully",
        data: result,
    });
});
exports.HospitalController = {
    createHospital,
    getAllHospitals,
    getActiveHospitals,
    getSingleHospital,
    updateHospital,
    softDeleteHospital,
};
//# sourceMappingURL=hospital.controller.js.map