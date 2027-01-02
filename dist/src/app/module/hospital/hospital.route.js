"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HospitalRoutes = void 0;
const express_1 = require("express");
const checkAuth_1 = require("../../middleware/checkAuth");
const demoAccountPolicy_1 = require("../../middleware/demoAccountPolicy");
const validateRequest_1 = require("../../middleware/validateRequest");
const hospital_controller_1 = require("./hospital.controller");
const hospital_validation_1 = require("./hospital.validation");
const enums_1 = require("../../../../prisma/generated/prisma/enums");
const router = (0, express_1.Router)();
router.post("/", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, (0, validateRequest_1.validateRequest)(hospital_validation_1.HospitalValidation.CreateHospitalZodSchema), hospital_controller_1.HospitalController.createHospital);
router.get("/", (0, checkAuth_1.auth)(enums_1.Role.ADMIN, enums_1.Role.DRIVER, enums_1.Role.USER), hospital_controller_1.HospitalController.getAllHospitals);
router.get("/active", (0, checkAuth_1.auth)(enums_1.Role.ADMIN, enums_1.Role.DRIVER, enums_1.Role.USER), hospital_controller_1.HospitalController.getActiveHospitals);
router.get("/:hospitalId", (0, checkAuth_1.auth)(enums_1.Role.ADMIN, enums_1.Role.DRIVER, enums_1.Role.USER), hospital_controller_1.HospitalController.getSingleHospital);
router.patch("/:hospitalId", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, (0, validateRequest_1.validateRequest)(hospital_validation_1.HospitalValidation.UpdateHospitalZodSchema), hospital_controller_1.HospitalController.updateHospital);
router.delete("/:hospitalId", (0, checkAuth_1.auth)(enums_1.Role.ADMIN), demoAccountPolicy_1.demoAccountPolicy, hospital_controller_1.HospitalController.softDeleteHospital);
exports.HospitalRoutes = router;
//# sourceMappingURL=hospital.route.js.map