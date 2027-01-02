"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = require("express");
//import { Role } from "../../../generated/prisma";
const checkAuth_1 = require("../../middleware/checkAuth");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const validateRequest_1 = require("../../middleware/validateRequest");
const user_controller_1 = require("./user.controller");
const user_validation_1 = require("./user.validation");
const enums_1 = require("../../../../prisma/generated/prisma/enums");
const upload_1 = require("../../middleware/upload");
const router = (0, express_1.Router)();
router.patch("/me", (0, checkAuth_1.auth)(enums_1.Role.USER, enums_1.Role.DRIVER, enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, (0, validateRequest_1.validateRequest)(user_validation_1.UserValidation.UpdateProfileZodSchema), user_controller_1.UserController.updateMyProfile);
router.get("/me/notifications", (0, checkAuth_1.auth)(enums_1.Role.USER, enums_1.Role.DRIVER, enums_1.Role.ADMIN), user_controller_1.UserController.getMyNotifications);
router.patch("/me/notifications/:notificationId/read", (0, checkAuth_1.auth)(enums_1.Role.USER, enums_1.Role.DRIVER, enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, user_controller_1.UserController.markNotificationRead);
// ...
router.patch("/me/avatar", (0, checkAuth_1.auth)(enums_1.Role.USER, enums_1.Role.DRIVER, enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, upload_1.upload.single("avatar"), user_controller_1.UserController.updateMyAvatar);
exports.UserRoutes = router;
//# sourceMappingURL=user.route.js.map