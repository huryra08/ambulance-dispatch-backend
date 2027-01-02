"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationRoutes = void 0;
const express_1 = require("express");
const checkAuth_1 = require("../../middleware/checkAuth");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const notification_controller_1 = require("./notification.controller");
const router = (0, express_1.Router)();
router.get("/", (0, checkAuth_1.auth)(), notification_controller_1.NotificationController.getMyNotifications);
router.patch("/read-all", (0, checkAuth_1.auth)(), demoAccountPolicy_1.demoAccountPolicy, notification_controller_1.NotificationController.markAllAsRead);
router.patch("/:notificationId/read", (0, checkAuth_1.auth)(), demoAccountPolicy_1.demoAccountPolicy, notification_controller_1.NotificationController.markAsRead);
exports.NotificationRoutes = router;
//# sourceMappingURL=notification.route.js.map