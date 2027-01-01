import { Router } from "express";
import { auth } from "../../middleware/checkAuth";
import { demoAccountPolicy } from "../../middleware/demoAccountPolicy";
import { NotificationController } from "./notification.controller";

const router = Router();

router.get("/", auth(), NotificationController.getMyNotifications);
router.patch("/read-all", auth(), demoAccountPolicy, NotificationController.markAllAsRead);
router.patch("/:notificationId/read", auth(), demoAccountPolicy, NotificationController.markAsRead);

export const NotificationRoutes = router;
