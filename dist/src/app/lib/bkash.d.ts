export declare const getBkashIdToken: () => Promise<string>;
export declare const createBkashPayment: (params: {
    amount: string;
    merchantInvoiceNumber: string;
    callbackURL: string;
}) => Promise<any>;
export declare const executeBkashPayment: (paymentID: string) => Promise<any>;
export declare const queryBkashPayment: (paymentID: string) => Promise<any>;
//# sourceMappingURL=bkash.d.ts.map