import { Router } from "express";
import { auth } from "../../middleware/checkAuth";
import { demoAccountPolicy } from "../../middleware/demoAccountPolicy";
import { validateRequest } from "../../middleware/validateRequest";
import { AdminController } from "./admin.controller";
import { AdminValidation } from "./admin.validation";
import { Role } from "../../../../prisma/generated/prisma/enums";

const router = Router();

router.use(auth(Role.ADMIN));

router.get("/dashboard-stats", demoAccountPolicy, AdminController.getDashboardStats);

router.get("/dispatch", demoAccountPolicy, AdminController.getDispatchDashboard);

router.post(
	"/dispatch/:requestId/assign",
	demoAccountPolicy,
	validateRequest(AdminValidation.AssignAmbulanceZodSchema),
	AdminController.assignAmbulance,
);

router.get("/audit-logs", demoAccountPolicy, AdminController.getAuditLogs);

router.get("/users", demoAccountPolicy, AdminController.getAllUsers);

router.patch(
	"/users/:userId/status",
	demoAccountPolicy,
	validateRequest(AdminValidation.UpdateUserStatusZodSchema),
	AdminController.updateUserStatus,
);

export const AdminRoutes = router;
