"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const http_status_1 = __importDefault(require("http-status"));
const config_1 = __importDefault(require("../config"));
const AppError_1 = require("../utils/AppError");
const client_1 = require("../../../prisma/generated/prisma/client");
const globalErrorHandler = (err, _req, res, _next) => {
    if (config_1.default.node_env === "development") {
        console.error("Error from Global Error Handler:", err);
    }
    let statusCode = http_status_1.default.INTERNAL_SERVER_ERROR;
    let message = err.message || "Something went wrong";
    let errors = [];
    if (err instanceof client_1.Prisma.PrismaClientValidationError) {
        statusCode = http_status_1.default.BAD_REQUEST;
        message = "Invalid or missing fields in the request";
    }
    else if (err.type === "entity.parse.failed") {
        statusCode = http_status_1.default.BAD_REQUEST;
        message = "Invalid JSON in request body";
    }
    else if (err instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2002") {
            statusCode = http_status_1.default.CONFLICT;
            message = `Duplicate value for field(s): ${err.meta?.target?.join(", ")}`;
        }
        else if (err.code === "P2003") {
            statusCode = http_status_1.default.BAD_REQUEST;
            message = "Foreign key constraint failed";
        }
        else if (err.code === "P2025") {
            statusCode = http_status_1.default.NOT_FOUND;
            message = "The requested record was not found";
        }
    }
    else if (err instanceof AppError_1.AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }
    else if (err.name === "ZodError") {
        statusCode = http_status_1.default.BAD_REQUEST;
        message = "Validation error";
        errors = err.issues;
    }
    else if (err instanceof Error) {
        message = err.message;
    }
    res.status(statusCode).json({
        success: false,
        message,
        errors,
        stack: config_1.default.node_env === "development" ? err.stack : undefined,
    });
};
exports.globalErrorHandler = globalErrorHandler;
//# sourceMappingURL=globalErrorHandler.js.map