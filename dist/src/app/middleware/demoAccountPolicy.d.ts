import type { NextFunction, Request, Response } from "express";
export declare const DEMO_EMAIL_SUFFIX = "@ambulance.app";
export declare const DEMO_READ_ONLY_MESSAGE = "Demo accounts are read-only";
export declare const demoEmailFilter: {
    readonly endsWith: "@ambulance.app";
    readonly mode: "insensitive";
};
export declare const isDemoEmail: (email: string) => boolean;
export declare const demoAccountPolicy: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=demoAccountPolicy.d.ts.map