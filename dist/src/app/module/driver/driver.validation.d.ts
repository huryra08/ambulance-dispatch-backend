import { z } from "zod";
export declare const DriverValidation: {
    CreateDriverZodSchema: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodString;
        password: z.ZodString;
        phone: z.ZodOptional<z.ZodString>;
        licenseNumber: z.ZodString;
        yearsOfExperience: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    UpdateDriverZodSchema: z.ZodObject<{
        licenseNumber: z.ZodOptional<z.ZodString>;
        yearsOfExperience: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    VerifyDriverZodSchema: z.ZodObject<{
        verificationStatus: z.ZodEnum<{
            APPROVED: "APPROVED";
            REJECTED: "REJECTED";
        }>;
        rejectionReason: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    UpdateAvailabilityZodSchema: z.ZodObject<{
        availability: z.ZodEnum<{
            AVAILABLE: "AVAILABLE";
            OFFLINE: "OFFLINE";
            ON_TRIP: "ON_TRIP";
        }>;
    }, z.core.$strip>;
    UpdateLocationZodSchema: z.ZodObject<{
        lat: z.ZodNumber;
        lng: z.ZodNumber;
    }, z.core.$strip>;
};
//# sourceMappingURL=driver.validation.d.ts.map