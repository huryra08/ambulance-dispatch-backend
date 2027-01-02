export interface IInitiatePaymentPayload {
    emergencyRequestId: string;
    gateway: "BKASH" | "SSLCOMMERZ";
}
export interface IBkashExecutePayload {
    paymentID: string;
}
export interface IConfirmCashPaymentPayload {
    emergencyRequestId: string;
}
//# sourceMappingURL=payment.interface.d.ts.map