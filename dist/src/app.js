"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const http_status_1 = __importDefault(require("http-status"));
const config_1 = __importDefault(require("./app/config"));
const globalErrorHandler_1 = require("./app/middleware/globalErrorHandler");
const notFound_1 = require("./app/middleware/notFound");
const rateLimiter_1 = require("./app/middleware/rateLimiter");
const admin_route_1 = require("./app/module/admin/admin.route");
const ambulance_route_1 = require("./app/module/ambulance/ambulance.route");
const auth_route_1 = require("./app/module/auth/auth.route");
const driver_route_1 = require("./app/module/driver/driver.route");
const emergencyRequest_route_1 = require("./app/module/emergencyRequest/emergencyRequest.route");
const hospital_route_1 = require("./app/module/hospital/hospital.route");
const notification_route_1 = require("./app/module/notification/notification.route");
const payment_route_1 = require("./app/module/payment/payment.route");
const user_route_1 = require("./app/module/user/user.route");
const app = (0, express_1.default)();
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: config_1.default.frontend_url,
    credentials: true,
}));
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use(rateLimiter_1.globalRateLimiter);
app.use("/api/v1/auth", auth_route_1.AuthRoutes);
app.use("/api/v1/users", user_route_1.UserRoutes);
app.use("/api/v1/drivers", driver_route_1.DriverRoutes);
app.use("/api/v1/ambulances", ambulance_route_1.AmbulanceRoutes);
app.use("/api/v1/hospitals", hospital_route_1.HospitalRoutes);
app.use("/api/v1/emergency-requests", emergencyRequest_route_1.EmergencyRequestRoutes);
app.use("/api/v1/payments", payment_route_1.PaymentRoutes);
app.use("/api/v1/notifications", notification_route_1.NotificationRoutes);
app.use("/api/v1/admin", admin_route_1.AdminRoutes);
app.get("/", (_req, res) => {
    res.status(http_status_1.default.OK).json({
        success: true,
        message: "Emergency Ambulance Dispatch System API is running",
        data: null,
    });
});
app.use(notFound_1.notFound);
app.use(globalErrorHandler_1.globalErrorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map