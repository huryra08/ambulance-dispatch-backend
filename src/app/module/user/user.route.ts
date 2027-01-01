import { Router } from "express";
//import { Role } from "../../../generated/prisma";
import { auth } from "../../middleware/checkAuth";
import { demoAccountPolicy } from "../../middleware/demoAccountPolicy";
import { validateRequest } from "../../middleware/validateRequest";
import { UserController } from "./user.controller";
import { UserValidation } from "./user.validation";
import { Role } from "../../../../prisma/generated/prisma/enums";
import { upload } from "../../middleware/upload";

const router = Router();

router.patch(
	"/me",
	auth(Role.USER, Role.DRIVER, Role.ADMIN),
	demoAccountPolicy,
	validateRequest(UserValidation.UpdateProfileZodSchema),
	UserController.updateMyProfile,
);

router.get(
	"/me/notifications",
	auth(Role.USER, Role.DRIVER, Role.ADMIN),
	UserController.getMyNotifications,
);

router.patch(
	"/me/notifications/:notificationId/read",
	auth(Role.USER, Role.DRIVER, Role.ADMIN),
	demoAccountPolicy,
	UserController.markNotificationRead,
);



// ...
router.patch(
	"/me/avatar",
	auth(Role.USER, Role.DRIVER, Role.ADMIN),
	demoAccountPolicy,
	upload.single("avatar"),
	UserController.updateMyAvatar,
);

export const UserRoutes = router;
