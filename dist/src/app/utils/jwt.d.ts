import { type JwtPayload, type SignOptions } from "jsonwebtoken";
declare const createToken: (payload: JwtPayload, secret: string, expiresIn: SignOptions["expiresIn"]) => string;
declare const verifyToken: (token: string, secret: string) => {
    success: true;
    data: string | JwtPayload;
    error: undefined;
} | {
    success: false;
    data: undefined;
    error: string;
};
export declare const jwtUtils: {
    createToken: typeof createToken;
    verifyToken: typeof verifyToken;
};
export {};
//# sourceMappingURL=jwt.d.ts.map