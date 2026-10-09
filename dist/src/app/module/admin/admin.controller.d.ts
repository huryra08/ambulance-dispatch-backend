import type { Request, Response } from "express";
export declare const AdminController: {
    getDashboardStats: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getDispatchDashboard: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    assignAmbulance: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAuditLogs: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAllUsers: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateUserStatus: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=admin.controller.d.ts.map