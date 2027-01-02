import type { NextFunction, Request, Response } from "express";
import { Role } from "../../../prisma/generated/prisma/enums";
export interface RequestUser {
    email: string;
    name: string;
    userId: string;
    role: Role;
    isDemo: boolean;
}
declare global {
    namespace Express {
        interface Request {
            user?: RequestUser;
        }
    }
}
export declare const auth: (...requiredRoles: Role[]) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=checkAuth.d.ts.map