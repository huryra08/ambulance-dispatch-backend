"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmbulanceValidation = void 0;
const zod_1 = require("zod");
const AmbulanceTypeEnum = zod_1.z.enum(["BASIC", "ADVANCED_LIFE_SUPPORT", "ICU", "NEONATAL"]);
const AmbulanceStatusEnum = zod_1.z.enum(["AVAILABLE", "ON_TRIP", "MAINTENANCE", "OUT_OF_SERVICE"]);
const CreateAmbulanceZodSchema = zod_1.z.object({
    plateNumber: zod_1.z.string().min(2),
    type: AmbulanceTypeEnum.optional(),
    homeHospitalId: zod_1.z.string().uuid().optional(),
    driverId: zod_1.z.string().uuid().optional(),
});
const UpdateAmbulanceZodSchema = zod_1.z.object({
    type: AmbulanceTypeEnum.optional(),
    status: AmbulanceStatusEnum.optional(),
    homeHospitalId: zod_1.z.string().uuid().nullable().optional(),
    driverId: zod_1.z.string().uuid().nullable().optional(),
});
exports.AmbulanceValidation = {
    CreateAmbulanceZodSchema,
    UpdateAmbulanceZodSchema,
};
//# sourceMappingURL=ambulance.validation.js.map