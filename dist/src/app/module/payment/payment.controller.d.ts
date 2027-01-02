import type { Request, Response } from "express";
export declare const PaymentController: {
    initiatePayment: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    confirmCashPayment: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    bkashExecute: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    bkashCallback: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    sslCommerzSuccess: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    sslCommerzIpn: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    sslCommerzFail: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    sslCommerzCancel: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getMyPayments: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAllPayments: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSinglePayment: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=payment.controller.d.ts.map