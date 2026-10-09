interface IInitSslCommerzPayment {
    total_amount: number;
    tran_id: string;
    cus_name: string;
    cus_email: string;
    cus_phone: string;
    cus_add1: string;
    product_name?: string;
}
export declare const initSslCommerzPayment: (payload: IInitSslCommerzPayment) => Promise<{
    status: string;
    sessionkey: string;
    GatewayPageURL: string;
}>;
export declare const validateSslCommerzPayment: (val_id: string) => Promise<any>;
export {};
//# sourceMappingURL=sslcommerz.d.ts.map