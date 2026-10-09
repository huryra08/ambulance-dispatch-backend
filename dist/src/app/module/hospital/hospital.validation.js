"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HospitalValidation = void 0;
const zod_1 = require("zod");
const CreateHospitalZodSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    address: zod_1.z.string().min(3),
    lat: zod_1.z.number().min(-90).max(90),
    lng: zod_1.z.number().min(-180).max(180),
    contactNumber: zod_1.z.string().min(5),
    hasEmergencyUnit: zod_1.z.boolean().optional(),
    bedCapacity: zod_1.z.number().int().min(0).optional(),
});
const UpdateHospitalZodSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).optional(),
    address: zod_1.z.string().min(3).optional(),
    lat: zod_1.z.number().min(-90).max(90).optional(),
    lng: zod_1.z.number().min(-180).max(180).optional(),
    contactNumber: zod_1.z.string().min(5).optional(),
    hasEmergencyUnit: zod_1.z.boolean().optional(),
    bedCapacity: zod_1.z.number().int().min(0).optional(),
    isActive: zod_1.z.boolean().optional(),
});
exports.HospitalValidation = {
    CreateHospitalZodSchema,
    UpdateHospitalZodSchema,
};
//# sourceMappingURL=hospital.validation.js.map