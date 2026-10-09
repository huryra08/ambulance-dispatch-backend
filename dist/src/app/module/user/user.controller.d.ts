import type { Request, Response } from "express";
export declare const UserController: {
    updateMyProfile: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateMyAvatar: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getMyNotifications: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    markNotificationRead: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=user.controller.d.ts.map