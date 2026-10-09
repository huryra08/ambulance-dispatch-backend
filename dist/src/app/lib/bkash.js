"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryBkashPayment = exports.executeBkashPayment = exports.createBkashPayment = exports.getBkashIdToken = void 0;
const http_status_1 = __importDefault(require("http-status"));
const config_1 = __importDefault(require("../config"));
const AppError_1 = require("../utils/AppError");
const redis_1 = require("./redis");
const ID_TOKEN_KEY = "bkash:idToken";
const REFRESH_TOKEN_KEY = "bkash:refreshToken";
const getBkashIdToken = async () => {
    try {
        const cachedIdToken = await redis_1.redisClient.get(ID_TOKEN_KEY);
        const idTokenTTL = await redis_1.redisClient.ttl(ID_TOKEN_KEY);
        const cachedRefreshToken = await redis_1.redisClient.get(REFRESH_TOKEN_KEY);
        const refreshTokenTTL = await redis_1.redisClient.ttl(REFRESH_TOKEN_KEY);
        if (cachedIdToken && idTokenTTL > 600) {
            return cachedIdToken;
        }
        if (cachedRefreshToken && refreshTokenTTL > 600) {
            const refreshResponse = await fetch(`${config_1.default.bkash_base_url}/tokenized/checkout/token/refresh`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    username: config_1.default.bkash_username,
                    password: config_1.default.bkash_password,
                },
                body: JSON.stringify({
                    app_key: config_1.default.bkash_app_key,
                    app_secret: config_1.default.bkash_app_secret,
                    refresh_token: cachedRefreshToken,
                }),
            });
            if (!refreshResponse.ok) {
                throw new AppError_1.AppError(http_status_1.default.BAD_GATEWAY, "bKash access token refresh failed");
            }
            const result = (await refreshResponse.json());
            await redis_1.redisClient.set(ID_TOKEN_KEY, result.id_token, { EX: 60 * 60 });
            return result.id_token;
        }
        const grantResponse = await fetch(`${config_1.default.bkash_base_url}/tokenized/checkout/token/grant`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                username: config_1.default.bkash_username,
                password: config_1.default.bkash_password,
            },
            body: JSON.stringify({
                app_key: config_1.default.bkash_app_key,
                app_secret: config_1.default.bkash_app_secret,
            }),
        });
        if (!grantResponse.ok) {
            throw new AppError_1.AppError(http_status_1.default.BAD_GATEWAY, "bKash access token grant failed");
        }
        const result = (await grantResponse.json());
        await redis_1.redisClient.set(ID_TOKEN_KEY, result.id_token, { EX: 60 * 60 });
        await redis_1.redisClient.set(REFRESH_TOKEN_KEY, result.refresh_token, {
            EX: 60 * 60 * 24 * 28,
        });
        return result.id_token;
    }
    catch (error) {
        if (error instanceof AppError_1.AppError)
            throw error;
        throw new AppError_1.AppError(http_status_1.default.BAD_GATEWAY, error.message);
    }
};
exports.getBkashIdToken = getBkashIdToken;
const createBkashPayment = async (params) => {
    const idToken = await (0, exports.getBkashIdToken)();
    const response = await fetch(`${config_1.default.bkash_base_url}/tokenized/checkout/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: idToken,
            "X-App-Key": config_1.default.bkash_app_key,
        },
        body: JSON.stringify({
            mode: "0011",
            payerReference: params.merchantInvoiceNumber,
            callbackURL: params.callbackURL,
            amount: params.amount,
            currency: "BDT",
            intent: "sale",
            merchantInvoiceNumber: params.merchantInvoiceNumber,
        }),
    });
    const result = (await response.json());
    if (!response.ok || result.statusCode !== "0000") {
        throw new AppError_1.AppError(http_status_1.default.BAD_GATEWAY, result.statusMessage || "bKash create payment failed");
    }
    return result;
};
exports.createBkashPayment = createBkashPayment;
const executeBkashPayment = async (paymentID) => {
    const idToken = await (0, exports.getBkashIdToken)();
    const response = await fetch(`${config_1.default.bkash_base_url}/tokenized/checkout/execute`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: idToken,
            "X-App-Key": config_1.default.bkash_app_key,
        },
        body: JSON.stringify({ paymentID }),
    });
    const result = (await response.json());
    return result;
};
exports.executeBkashPayment = executeBkashPayment;
const queryBkashPayment = async (paymentID) => {
    const idToken = await (0, exports.getBkashIdToken)();
    const response = await fetch(`${config_1.default.bkash_base_url}/tokenized/checkout/payment/status`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: idToken,
            "X-App-Key": config_1.default.bkash_app_key,
        },
        body: JSON.stringify({ paymentID }),
    });
    return response.json();
};
exports.queryBkashPayment = queryBkashPayment;
//# sourceMappingURL=bkash.js.map