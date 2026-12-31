import type { Request, Response } from "express";
export declare const EmergencyRequestController: {
    createRequest: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAllRequests: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getMyRequests: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getDriverAssignedRequests: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSingleRequest: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    assignAmbulance: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateStatus: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateDestination: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    cancelRequest: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=emergencyRequest.controller.d.ts.map