"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedSuperAdmin = void 0;
const enums_1 = require("./../../../prisma/generated/prisma/enums");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
//import { AuthProvider, Role, UserStatus } from "../../generated/prisma";
const config_1 = __importDefault(require("../config"));
const prisma_1 = require("../lib/prisma");
/**
 * Idempotently ensures a SUPER-privileged ADMIN account exists so the
 * grader / developer can log in immediately after `npm run seed`
 * (or on first server boot) without any manual DB work.
 */
const seedSuperAdmin = async () => {
    if (!config_1.default.super_admin_email || !config_1.default.super_admin_password) {
        console.warn("⚠️  SUPER_ADMIN_EMAIL / SUPER_ADMIN_PASSWORD not set, skipping admin seed");
        return;
    }
    const existing = await prisma_1.prisma.user.findUnique({
        where: { email: config_1.default.super_admin_email },
    });
    if (existing)
        return;
    const hashedPassword = await bcryptjs_1.default.hash(config_1.default.super_admin_password, Number(config_1.default.bcrypt_salt_rounds));
    await prisma_1.prisma.user.create({
        data: {
            name: config_1.default.super_admin_name || "Super Admin",
            email: config_1.default.super_admin_email,
            password: hashedPassword,
            role: enums_1.Role.ADMIN,
            status: enums_1.UserStatus.ACTIVE,
            authProvider: enums_1.AuthProvider.CREDENTIAL,
            emailVerified: true,
        },
    });
    console.log(`✅ Seeded admin account: ${config_1.default.super_admin_email}`);
};
exports.seedSuperAdmin = seedSuperAdmin;
// Allow running directly via `npm run seed`
const isDirectRun = process.argv[1]?.includes("seed");
if (isDirectRun) {
    (0, exports.seedSuperAdmin)()
        .then(() => process.exit(0))
        .catch((error) => {
        console.error(error);
        process.exit(1);
    });
}
//# sourceMappingURL=seed.js.map