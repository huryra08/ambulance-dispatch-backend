import { z } from "zod";
export declare const AmbulanceValidation: {
    CreateAmbulanceZodSchema: z.ZodObject<{
        plateNumber: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            ADVANCED_LIFE_SUPPORT: "ADVANCED_LIFE_SUPPORT";
            BASIC: "BASIC";
            ICU: "ICU";
            NEONATAL: "NEONATAL";
        }>>;
        homeHospitalId: z.ZodOptional<z.ZodString>;
        driverId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    UpdateAmbulanceZodSchema: z.ZodObject<{
        type: z.ZodOptional<z.ZodEnum<{
            ADVANCED_LIFE_SUPPORT: "ADVANCED_LIFE_SUPPORT";
            BASIC: "BASIC";
            ICU: "ICU";
            NEONATAL: "NEONATAL";
        }>>;
        status: z.ZodOptional<z.ZodEnum<{
            AVAILABLE: "AVAILABLE";
            MAINTENANCE: "MAINTENANCE";
            ON_TRIP: "ON_TRIP";
            OUT_OF_SERVICE: "OUT_OF_SERVICE";
        }>>;
        homeHospitalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        driverId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>;
};
//# sourceMappingURL=ambulance.validation.d.ts.map