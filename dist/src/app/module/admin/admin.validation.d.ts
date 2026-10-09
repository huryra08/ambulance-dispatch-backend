import { z } from "zod";
export declare const AdminValidation: {
    UpdateUserStatusZodSchema: z.ZodObject<{
        status: z.ZodEnum<{
            ACTIVE: "ACTIVE";
            BLOCKED: "BLOCKED";
        }>;
    }, z.core.$strip>;
    AssignAmbulanceZodSchema: z.ZodObject<{
        ambulanceId: z.ZodString;
    }, z.core.$strip>;
};
//# sourceMappingURL=admin.validation.d.ts.map