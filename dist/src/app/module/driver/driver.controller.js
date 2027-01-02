"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendResponse_1 = require("../../utils/sendResponse");
const driver_service_1 = require("./driver.service");
const createDriver = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await driver_service_1.DriverService.createDriver(req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        message: "Driver account created successfully",
        data: result,
    });
});
const getAllDrivers = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await driver_service_1.DriverService.getAllDrivers(req.query, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Drivers fetched successfully",
        data: result.data,
        meta: result.meta,
    });
});
const getSingleDriver = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const driverId = req.params.driverId;
    if (typeof driverId !== "string" || driverId.trim() === "") {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Driver ID is required",
            data: undefined
        });
    }
    const result = await driver_service_1.DriverService.getSingleDriver(driverId, req.user?.isDemo ?? false);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Driver fetched successfully",
        data: result,
    });
});
const getMyDriverProfile = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await driver_service_1.DriverService.getMyDriverProfile(user.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Driver profile fetched successfully",
        data: result,
    });
});
const updateDriver = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const driverId = req.params.driverId;
    if (typeof driverId !== "string" || driverId.trim() === "") {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Driver ID is required",
            data: undefined,
        });
    }
    const result = await driver_service_1.DriverService.updateDriver(driverId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Driver updated successfully",
        data: result,
    });
});
const verifyDriver = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const driverId = req.params.driverId;
    if (typeof driverId !== "string" || driverId.trim() === "") {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Driver ID is required",
            data: undefined,
        });
    }
    const result = await driver_service_1.DriverService.verifyDriver(driverId, admin.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Driver verification updated successfully",
        data: result,
    });
});
const updateMyAvailability = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await driver_service_1.DriverService.updateMyAvailability(user.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Availability updated successfully",
        data: result,
    });
});
const updateMyLocation = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await driver_service_1.DriverService.updateMyLocation(user.userId, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Location updated successfully",
        data: result,
    });
});
const softDeleteDriver = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const admin = req.user;
    const driverId = req.params.driverId;
    if (typeof driverId !== "string" || driverId.trim() === "") {
        return (0, sendResponse_1.sendResponse)(res, {
            statusCode: http_status_1.default.BAD_REQUEST,
            success: false,
            message: "Driver ID is required",
            data: undefined,
        });
    }
    const result = await driver_service_1.DriverService.softDeleteDriver(driverId, admin.userId);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "Driver deleted successfully",
        data: result,
    });
});
const updateMyLicensePhoto = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const user = req.user;
    const result = await driver_service_1.DriverService.updateMyLicensePhoto(user.userId, req.file);
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "License photo updated successfully. Verification status reset to pending review.",
        data: result,
    });
});
exports.DriverController = {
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
//# sourceMappingURL=driver.controller.js.map