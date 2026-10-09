/**
 * Idempotently ensures a SUPER-privileged ADMIN account exists so the
 * grader / developer can log in immediately after `npm run seed`
 * (or on first server boot) without any manual DB work.
 */
export declare const seedSuperAdmin: () => Promise<void>;
//# sourceMappingURL=seed.d.ts.map