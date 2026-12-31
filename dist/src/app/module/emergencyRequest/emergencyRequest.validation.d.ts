import { z } from "zod";
export declare const EmergencyRequestValidation: {
    CreateEmergencyRequestZodSchema: z.ZodObject<{
        patientName: z.ZodString;
        patientPhone: z.ZodString;
        patientAge: z.ZodOptional<z.ZodNumber>;
        patientGender: z.ZodOptional<z.ZodEnum<{
            FEMALE: "FEMALE";
            MALE: "MALE";
            OTHER: "OTHER";
        }>>;
        notes: z.ZodOptional<z.ZodString>;
        pickupAddress: z.ZodString;
        pickupLat: z.ZodNumber;
        pickupLng: z.ZodNumber;
        priority: z.ZodOptional<z.ZodEnum<{
            CRITICAL: "CRITICAL";
            HIGH: "HIGH";
            LOW: "LOW";
            MEDIUM: "MEDIUM";
        }>>;
    }, z.core.$strip>;
    AssignAmbulanceZodSchema: z.ZodObject<{
        ambulanceId: z.ZodString;
    }, z.core.$strip>;
    UpdateStatusZodSchema: z.ZodObject<{
        status: z.ZodEnum<{
            ARRIVED_AT_HOSPITAL: "ARRIVED_AT_HOSPITAL";
            ARRIVED_AT_PICKUP: "ARRIVED_AT_PICKUP";
            COMPLETED: "COMPLETED";
            DRIVER_EN_ROUTE: "DRIVER_EN_ROUTE";
            EN_ROUTE_TO_HOSPITAL: "EN_ROUTE_TO_HOSPITAL";
            PATIENT_ONBOARD: "PATIENT_ONBOARD";
        }>;
        hospitalId: z.ZodOptional<z.ZodString>;
        distanceKm: z.ZodOptional<z.ZodNumber>;
        fareAmount: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    CancelRequestZodSchema: z.ZodObject<{
        cancelReason: z.ZodString;
    }, z.core.$strip>;
    UpdateDestinationZodSchema: z.ZodObject<{
        hospitalId: z.ZodOptional<z.ZodString>;
        newHospital: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            address: z.ZodString;
            lat: z.ZodNumber;
            lng: z.ZodNumber;
            contactNumber: z.ZodString;
            hasEmergencyUnit: z.ZodOptional<z.ZodBoolean>;
            bedCapacity: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
};
//# sourceMappingURL=emergencyRequest.validation.d.ts.map