"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriverValidation = void 0;
const zod_1 = require("zod");
const CreateDriverZodSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
    phone: zod_1.z.string().optional(),
    licenseNumber: zod_1.z.string().min(3),
    yearsOfExperience: zod_1.z.number().int().min(0).optional(),
});
const UpdateDriverZodSchema = zod_1.z.object({
    licenseNumber: zod_1.z.string().min(3).optional(),
    yearsOfExperience: zod_1.z.number().int().min(0).optional(),
});
const VerifyDriverZodSchema = zod_1.z.object({
    verificationStatus: zod_1.z.enum(["APPROVED", "REJECTED"]),
    rejectionReason: zod_1.z.string().optional(),
});
const UpdateAvailabilityZodSchema = zod_1.z.object({
    availability: zod_1.z.enum(["OFFLINE", "AVAILABLE", "ON_TRIP"]),
});
const UpdateLocationZodSchema = zod_1.z.object({
    lat: zod_1.z.number().min(-90).max(90),
    lng: zod_1.z.number().min(-180).max(180),
});
exports.DriverValidation = {
    CreateDriverZodSchema,
    UpdateDriverZodSchema,
    VerifyDriverZodSchema,
    UpdateAvailabilityZodSchema,
    UpdateLocationZodSchema,
};
//# sourceMappingURL=driver.validation.js.map