import { z } from "zod";
export declare const HospitalValidation: {
    CreateHospitalZodSchema: z.ZodObject<{
        name: z.ZodString;
        address: z.ZodString;
        lat: z.ZodNumber;
        lng: z.ZodNumber;
        contactNumber: z.ZodString;
        hasEmergencyUnit: z.ZodOptional<z.ZodBoolean>;
        bedCapacity: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    UpdateHospitalZodSchema: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        address: z.ZodOptional<z.ZodString>;
        lat: z.ZodOptional<z.ZodNumber>;
        lng: z.ZodOptional<z.ZodNumber>;
        contactNumber: z.ZodOptional<z.ZodString>;
        hasEmergencyUnit: z.ZodOptional<z.ZodBoolean>;
        bedCapacity: z.ZodOptional<z.ZodNumber>;
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
};
//# sourceMappingURL=hospital.validation.d.ts.map