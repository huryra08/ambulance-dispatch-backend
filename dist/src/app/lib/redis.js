"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setWithExpiry = exports.redisClient = void 0;
const redis_1 = require("redis");
const config_1 = __importDefault(require("../config"));
exports.redisClient = (0, redis_1.createClient)({
    username: config_1.default.redis_user,
    password: config_1.default.redis_password,
    socket: {
        host: config_1.default.redis_host,
        port: Number(config_1.default.redis_port)
    }
});
let hasLoggedError = false;
exports.redisClient.on("error", (err) => {
    if (!hasLoggedError) {
        console.error(` Redis connection failed (${err.message}). Is Redis running at ` +
            `${config_1.default.redis_host}:${config_1.default.redis_port}? OTP/email-verification, ` +
            "password reset, and bKash token caching will not work until it is.");
        hasLoggedError = true;
    }
});
exports.redisClient.on("connect", () => {
    hasLoggedError = false;
});
const setWithExpiry = async (key, value, expirationSeconds) => {
    await exports.redisClient.set(key, value, { EX: expirationSeconds });
};
exports.setWithExpiry = setWithExpiry;
//# sourceMappingURL=redis.js.map