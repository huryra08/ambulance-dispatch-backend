import type { Request, Response } from "express";
export declare const NotificationController: {
    getMyNotifications: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    markAsRead: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    markAllAsRead: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=notification.controller.d.ts.map