"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidation = void 0;
const zod_1 = require("zod");
const UpdateProfileZodSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).optional(),
    phone: zod_1.z.string().optional(),
});
exports.UserValidation = {
    UpdateProfileZodSchema,
};
//# sourceMappingURL=user.validation.js.map