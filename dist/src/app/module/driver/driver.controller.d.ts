import type { Request, Response } from "express";
export declare const DriverController: {
    createDriver: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAllDrivers: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSingleDriver: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getMyDriverProfile: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateDriver: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    verifyDriver: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateMyAvailability: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateMyLocation: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    softDeleteDriver: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateMyLicensePhoto: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=driver.controller.d.ts.map