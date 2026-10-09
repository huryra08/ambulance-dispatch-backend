"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtUtils = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const createToken = (payload, secret, expiresIn) => {
    return jsonwebtoken_1.default.sign(payload, secret, { expiresIn });
};
const verifyToken = (token, secret) => {
    try {
        const verifiedToken = jsonwebtoken_1.default.verify(token, secret);
        return {
            success: true,
            data: verifiedToken,
            error: undefined,
        };
    }
    catch (error) {
        return {
            success: false,
            data: undefined,
            error: error.message,
        };
    }
};
exports.jwtUtils = {
    createToken,
    verifyToken,
};
//# sourceMappingURL=jwt.js.map