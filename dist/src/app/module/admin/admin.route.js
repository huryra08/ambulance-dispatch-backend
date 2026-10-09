"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminRoutes = void 0;
const enums_1 = require("./../../../../prisma/generated/prisma/enums");
const express_1 = require("express");
const checkAuth_1 = require("../../middleware/checkAuth");
const validateRequest_1 = require("../../middleware/validateRequest");
const admin_controller_1 = require("./admin.controller");
const admin_validation_1 = require("./admin.validation");
const router = (0, express_1.Router)();
router.get("/dashboard-stats", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), admin_controller_1.AdminController.getDashboardStats);
router.get("/dispatch", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), admin_controller_1.AdminController.getDispatchDashboard);
router.post("/dispatch/:requestId/assign", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), (0, validateRequest_1.validateRequest)(admin_validation_1.AdminValidation.AssignAmbulanceZodSchema), admin_controller_1.AdminController.assignAmbulance);
router.get("/audit-logs", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), admin_controller_1.AdminController.getAuditLogs);
router.get("/users", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), admin_controller_1.AdminController.getAllUsers);
router.patch("/users/:userId/status", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), (0, validateRequest_1.validateRequest)(admin_validation_1.AdminValidation.UpdateUserStatusZodSchema), admin_controller_1.AdminController.updateUserStatus);
exports.AdminRoutes = router;
//# sourceMappingURL=admin.route.js.map