"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateQuery = exports.validateRequest = void 0;
const http_status_1 = __importDefault(require("http-status"));
const AppError_1 = require("../utils/AppError");
const catchAsync_1 = require("../utils/catchAsync");
const validateRequest = (zodSchema) => {
    return (0, catchAsync_1.catchAsync)((req, _res, next) => {
        const payload = req.body ?? {};
        const result = zodSchema.safeParse(payload);
        if (!result.success) {
            const firstIssue = result.error.issues[0];
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, firstIssue?.message || "Validation failed");
        }
        req.body = result.data;
        next();
    });
};
exports.validateRequest = validateRequest;
const validateQuery = (zodSchema) => {
    return (0, catchAsync_1.catchAsync)((req, _res, next) => {
        const result = zodSchema.safeParse(req.query ?? {});
        if (!result.success) {
            const firstIssue = result.error.issues[0];
            throw new AppError_1.AppError(http_status_1.default.BAD_REQUEST, firstIssue?.message || "Invalid query parameters");
        }
        next();
    });
};
exports.validateQuery = validateQuery;
//# sourceMappingURL=validateRequest.js.map