"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmbulanceRoutes = void 0;
const express_1 = require("express");
//import { Role } from "../../../generated/prisma";
const checkAuth_1 = require("../../middleware/checkAuth");
const validateRequest_1 = require("../../middleware/validateRequest");
const ambulance_controller_1 = require("./ambulance.controller");
const ambulance_validation_1 = require("./ambulance.validation");
const enums_1 = require("../../../../prisma/generated/prisma/enums");
const router = (0, express_1.Router)();
router.post("/", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), (0, validateRequest_1.validateRequest)(ambulance_validation_1.AmbulanceValidation.CreateAmbulanceZodSchema), ambulance_controller_1.AmbulanceController.createAmbulance);
router.get("/", (0, checkAuth_1.auth)(enums_1.Role.ADMIN, enums_1.Role.DRIVER), ambulance_controller_1.AmbulanceController.getAllAmbulances);
router.get("/:ambulanceId", (0, checkAuth_1.auth)(enums_1.Role.ADMIN, enums_1.Role.DRIVER), ambulance_controller_1.AmbulanceController.getSingleAmbulance);
router.patch("/:ambulanceId", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), (0, validateRequest_1.validateRequest)(ambulance_validation_1.AmbulanceValidation.UpdateAmbulanceZodSchema), ambulance_controller_1.AmbulanceController.updateAmbulance);
router.delete("/:ambulanceId", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), ambulance_controller_1.AmbulanceController.softDeleteAmbulance);
exports.AmbulanceRoutes = router;
//# sourceMappingURL=ambulance.route.js.map