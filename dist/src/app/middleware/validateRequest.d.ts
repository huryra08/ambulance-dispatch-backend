import type { NextFunction, Request, Response } from "express";
import type { ZodObject, ZodRawShape } from "zod";
export declare const validateRequest: (zodSchema: ZodObject<ZodRawShape>) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const validateQuery: (zodSchema: ZodObject<ZodRawShape>) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=validateRequest.d.ts.map