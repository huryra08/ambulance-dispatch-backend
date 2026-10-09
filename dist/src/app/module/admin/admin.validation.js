"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminValidation = void 0;
const zod_1 = require("zod");
const UpdateUserStatusZodSchema = zod_1.z.object({
    status: zod_1.z.enum(["ACTIVE", "BLOCKED"]),
});
const AssignAmbulanceZodSchema = zod_1.z.object({
    ambulanceId: zod_1.z.string().uuid("A valid ambulanceId is required"),
});
exports.AdminValidation = {
    UpdateUserStatusZodSchema,
    AssignAmbulanceZodSchema,
};
//# sourceMappingURL=admin.validation.js.map