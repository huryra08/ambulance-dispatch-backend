import { z } from "zod";

const UpdateUserStatusZodSchema = z.object({
	status: z.enum(["ACTIVE", "BLOCKED"]),
});

const AssignAmbulanceZodSchema = z.object({
	ambulanceId: z.string().uuid("A valid ambulanceId is required"),
});

export const AdminValidation = {
	UpdateUserStatusZodSchema,
	AssignAmbulanceZodSchema,
};
