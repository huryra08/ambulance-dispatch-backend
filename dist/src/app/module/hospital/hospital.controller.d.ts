import type { Request, Response } from "express";
export declare const HospitalController: {
    createHospital: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAllHospitals: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getActiveHospitals: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSingleHospital: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateHospital: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    softDeleteHospital: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=hospital.controller.d.ts.map