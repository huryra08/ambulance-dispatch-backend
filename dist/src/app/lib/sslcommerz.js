"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSslCommerzPayment = exports.initSslCommerzPayment = void 0;
const http_status_1 = __importDefault(require("http-status"));
const config_1 = __importDefault(require("../config"));
const AppError_1 = require("../utils/AppError");
const SSL_BASE_URL = config_1.default.sslcommerz_is_live
    ? "https://securepay.sslcommerz.com"
    : "https://sandbox.sslcommerz.com";
const initSslCommerzPayment = async (payload) => {
    const body = new URLSearchParams({
        store_id: config_1.default.sslcommerz_store_id,
        store_passwd: config_1.default.sslcommerz_store_password,
        total_amount: String(payload.total_amount),
        currency: "BDT",
        tran_id: payload.tran_id,
        success_url: config_1.default.sslcommerz_success_url,
        fail_url: config_1.default.sslcommerz_fail_url,
        cancel_url: config_1.default.sslcommerz_cancel_url,
        ipn_url: config_1.default.sslcommerz_ipn_url,
        shipping_method: "NO",
        product_name: payload.product_name || "Ambulance Trip Fare",
        product_category: "Emergency Service",
        product_profile: "service",
        cus_name: payload.cus_name,
        cus_email: payload.cus_email,
        cus_add1: payload.cus_add1,
        cus_city: "Dhaka",
        cus_country: "Bangladesh",
        cus_phone: payload.cus_phone,
    });
    const response = await fetch(`${SSL_BASE_URL}/gwprocess/v4/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
    });
    const result = (await response.json());
    if (result.status !== "SUCCESS") {
        throw new AppError_1.AppError(http_status_1.default.BAD_GATEWAY, result.failedreason || "SSLCommerz session initiation failed");
    }
    return result;
};
exports.initSslCommerzPayment = initSslCommerzPayment;
const validateSslCommerzPayment = async (val_id) => {
    const params = new URLSearchParams({
        val_id,
        store_id: config_1.default.sslcommerz_store_id,
        store_passwd: config_1.default.sslcommerz_store_password,
        format: "json",
    });
    const response = await fetch(`${SSL_BASE_URL}/validator/api/validationserverAPI.php?${params.toString()}`);
    return response.json();
};
exports.validateSslCommerzPayment = validateSslCommerzPayment;
//# sourceMappingURL=sslcommerz.js.map