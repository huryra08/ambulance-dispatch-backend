"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmergencyRequestValidation = void 0;
const zod_1 = require("zod");
const PriorityEnum = zod_1.z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]);
const CreateEmergencyRequestZodSchema = zod_1.z.object({
    patientName: zod_1.z.string().min(2),
    patientPhone: zod_1.z.string().min(6),
    patientAge: zod_1.z.number().int().min(0).max(130).optional(),
    patientGender: zod_1.z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
    notes: zod_1.z.string().optional(),
    pickupAddress: zod_1.z.string().min(3),
    pickupLat: zod_1.z.number().min(-90).max(90),
    pickupLng: zod_1.z.number().min(-180).max(180),
    priority: PriorityEnum.optional(),
});
const AssignAmbulanceZodSchema = zod_1.z.object({
    ambulanceId: zod_1.z.string().uuid("A valid ambulanceId is required"),
});
const UpdateStatusZodSchema = zod_1.z.object({
    status: zod_1.z.enum([
        "DRIVER_EN_ROUTE",
        "ARRIVED_AT_PICKUP",
        "PATIENT_ONBOARD",
        "EN_ROUTE_TO_HOSPITAL",
        "ARRIVED_AT_HOSPITAL",
        "COMPLETED",
    ]),
    hospitalId: zod_1.z.string().uuid().optional(),
    distanceKm: zod_1.z.number().min(0).optional(),
    fareAmount: zod_1.z.number().min(0).optional(),
});
const CancelRequestZodSchema = zod_1.z.object({
    cancelReason: zod_1.z.string().min(3, "Please provide a cancellation reason"),
});
const NewHospitalZodSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    address: zod_1.z.string().min(3),
    lat: zod_1.z.number().min(-90).max(90),
    lng: zod_1.z.number().min(-180).max(180),
    contactNumber: zod_1.z.string().min(5),
    hasEmergencyUnit: zod_1.z.boolean().optional(),
    bedCapacity: zod_1.z.number().int().min(0).optional(),
}).strict();
const UpdateDestinationZodSchema = zod_1.z
    .object({
    hospitalId: zod_1.z.string().uuid().optional(),
    newHospital: NewHospitalZodSchema.optional(),
})
    .strict()
    .refine((destination) => Boolean(destination.hospitalId) !== Boolean(destination.newHospital), {
    message: "Provide either hospitalId or newHospital details",
});
exports.EmergencyRequestValidation = {
    CreateEmergencyRequestZodSchema,
    AssignAmbulanceZodSchema,
    UpdateStatusZodSchema,
    CancelRequestZodSchema,
    UpdateDestinationZodSchema,
};
//# sourceMappingURL=emergencyRequest.validation.js.map