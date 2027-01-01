import { Router } from "express";
//import { Role } from "../../../generated/prisma";
import { auth } from "../../middleware/checkAuth";
import { demoAccountPolicy } from "../../middleware/demoAccountPolicy";
import { validateRequest } from "../../middleware/validateRequest";
import { DriverController } from "./driver.controller";
import { DriverValidation } from "./driver.validation";
import { Role } from "../../../../prisma/generated/prisma/enums";
import { upload } from "../../middleware/upload";


const router = Router();

router.post(
	"/",
	auth(Role.ADMIN),
	demoAccountPolicy,
	validateRequest(DriverValidation.CreateDriverZodSchema),
	DriverController.createDriver,
);

router.get("/", auth(Role.ADMIN), demoAccountPolicy, DriverController.getAllDrivers);

router.get("/me", auth(Role.DRIVER), DriverController.getMyDriverProfile);

router.patch(
	"/me/availability",
	auth(Role.DRIVER),
	validateRequest(DriverValidation.UpdateAvailabilityZodSchema),
	DriverController.updateMyAvailability,
);

router.patch(
	"/me/location",
	auth(Role.DRIVER),
	validateRequest(DriverValidation.UpdateLocationZodSchema),
	DriverController.updateMyLocation,
);

router.get("/:driverId", auth(Role.ADMIN), demoAccountPolicy, DriverController.getSingleDriver);

router.patch(
	"/:driverId",
	auth(Role.ADMIN),
	demoAccountPolicy,
	validateRequest(DriverValidation.UpdateDriverZodSchema),
	DriverController.updateDriver,
);

router.patch(
	"/:driverId/verify",
	auth(Role.ADMIN),
	demoAccountPolicy,
	validateRequest(DriverValidation.VerifyDriverZodSchema),
	DriverController.verifyDriver,
);

router.patch(
	"/me/license-photo",
	auth(Role.DRIVER),
	upload.single("licensePhoto"),
	DriverController.updateMyLicensePhoto,
);

router.delete("/:driverId", auth(Role.ADMIN), demoAccountPolicy, DriverController.softDeleteDriver);

export const DriverRoutes = router;
