import { Router } from "express";
import { auth } from "../../middleware/checkAuth";
import { demoAccountPolicy } from "../../middleware/demoAccountPolicy";
import { emergencyRequestLimiter } from "../../middleware/rateLimiter";
import { validateRequest } from "../../middleware/validateRequest";
import { EmergencyRequestController } from "./emergencyRequest.controller";
import { EmergencyRequestValidation } from "./emergencyRequest.validation";
import { Role } from "../../../../prisma/generated/prisma/enums";

const router = Router();

router.post(
	"/",
	auth(Role.USER),
	emergencyRequestLimiter,
	validateRequest(EmergencyRequestValidation.CreateEmergencyRequestZodSchema),
	EmergencyRequestController.createRequest,
);

router.get("/", auth(Role.ADMIN), demoAccountPolicy, EmergencyRequestController.getAllRequests);

router.get("/my-requests", auth(Role.USER), EmergencyRequestController.getMyRequests);

router.get(
	"/driver/assigned",
	auth(Role.DRIVER),
	EmergencyRequestController.getDriverAssignedRequests,
);

router.get(
	"/:requestId",
	auth(Role.ADMIN, Role.DRIVER, Role.USER),
	demoAccountPolicy,
	EmergencyRequestController.getSingleRequest,
);

router.post(
	"/:requestId/assign",
	auth(Role.ADMIN),
	demoAccountPolicy,
	validateRequest(EmergencyRequestValidation.AssignAmbulanceZodSchema),
	EmergencyRequestController.assignAmbulance,
);

router.patch(
	"/:requestId/status",
	auth(Role.DRIVER, Role.ADMIN),
	demoAccountPolicy,
	validateRequest(EmergencyRequestValidation.UpdateStatusZodSchema),
	EmergencyRequestController.updateStatus,
);

router.patch(
	"/:requestId/destination",
	auth(Role.DRIVER),
	validateRequest(EmergencyRequestValidation.UpdateDestinationZodSchema),
	EmergencyRequestController.updateDestination,
);

router.patch(
	"/:requestId/cancel",
	auth(Role.USER, Role.ADMIN),
	demoAccountPolicy,
	validateRequest(EmergencyRequestValidation.CancelRequestZodSchema),
	EmergencyRequestController.cancelRequest,
);

export const EmergencyRequestRoutes = router;
