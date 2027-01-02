export declare const Role: {
    readonly USER: 'USER';
    readonly DRIVER: 'DRIVER';
    readonly ADMIN: 'ADMIN';
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const UserStatus: {
    readonly ACTIVE: 'ACTIVE';
    readonly BLOCKED: 'BLOCKED';
    readonly DELETED: 'DELETED';
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const AuthProvider: {
    readonly CREDENTIAL: 'CREDENTIAL';
    readonly GOOGLE: 'GOOGLE';
};
export type AuthProvider = (typeof AuthProvider)[keyof typeof AuthProvider];
export declare const Gender: {
    readonly MALE: 'MALE';
    readonly FEMALE: 'FEMALE';
    readonly OTHER: 'OTHER';
};
export type Gender = (typeof Gender)[keyof typeof Gender];
export declare const DriverVerificationStatus: {
    readonly PENDING: 'PENDING';
    readonly APPROVED: 'APPROVED';
    readonly REJECTED: 'REJECTED';
};
export type DriverVerificationStatus = (typeof DriverVerificationStatus)[keyof typeof DriverVerificationStatus];
export declare const DriverAvailability: {
    readonly OFFLINE: 'OFFLINE';
    readonly AVAILABLE: 'AVAILABLE';
    readonly ON_TRIP: 'ON_TRIP';
};
export type DriverAvailability = (typeof DriverAvailability)[keyof typeof DriverAvailability];
export declare const AmbulanceType: {
    readonly BASIC: 'BASIC';
    readonly ADVANCED_LIFE_SUPPORT: 'ADVANCED_LIFE_SUPPORT';
    readonly ICU: 'ICU';
    readonly NEONATAL: 'NEONATAL';
};
export type AmbulanceType = (typeof AmbulanceType)[keyof typeof AmbulanceType];
export declare const AmbulanceStatus: {
    readonly AVAILABLE: 'AVAILABLE';
    readonly ON_TRIP: 'ON_TRIP';
    readonly MAINTENANCE: 'MAINTENANCE';
    readonly OUT_OF_SERVICE: 'OUT_OF_SERVICE';
};
export type AmbulanceStatus = (typeof AmbulanceStatus)[keyof typeof AmbulanceStatus];
export declare const RequestPriority: {
    readonly CRITICAL: 'CRITICAL';
    readonly HIGH: 'HIGH';
    readonly MEDIUM: 'MEDIUM';
    readonly LOW: 'LOW';
};
export type RequestPriority = (typeof RequestPriority)[keyof typeof RequestPriority];
export declare const RequestStatus: {
    readonly REQUESTED: 'REQUESTED';
    readonly ASSIGNED: 'ASSIGNED';
    readonly DRIVER_EN_ROUTE: 'DRIVER_EN_ROUTE';
    readonly ARRIVED_AT_PICKUP: 'ARRIVED_AT_PICKUP';
    readonly PATIENT_ONBOARD: 'PATIENT_ONBOARD';
    readonly EN_ROUTE_TO_HOSPITAL: 'EN_ROUTE_TO_HOSPITAL';
    readonly ARRIVED_AT_HOSPITAL: 'ARRIVED_AT_HOSPITAL';
    readonly COMPLETED: 'COMPLETED';
    readonly CANCELLED: 'CANCELLED';
};
export type RequestStatus = (typeof RequestStatus)[keyof typeof RequestStatus];
export declare const PaymentGateway: {
    readonly BKASH: 'BKASH';
    readonly SSLCOMMERZ: 'SSLCOMMERZ';
    readonly CASH: 'CASH';
};
export type PaymentGateway = (typeof PaymentGateway)[keyof typeof PaymentGateway];
export declare const PaymentStatus: {
    readonly PENDING: 'PENDING';
    readonly PAID: 'PAID';
    readonly FAILED: 'FAILED';
    readonly CANCELLED: 'CANCELLED';
    readonly REFUNDED: 'REFUNDED';
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export declare const NotificationType: {
    readonly REQUEST_CREATED: 'REQUEST_CREATED';
    readonly REQUEST_ASSIGNED: 'REQUEST_ASSIGNED';
    readonly REQUEST_STATUS_UPDATED: 'REQUEST_STATUS_UPDATED';
    readonly REQUEST_CANCELLED: 'REQUEST_CANCELLED';
    readonly PAYMENT_RECEIVED: 'PAYMENT_RECEIVED';
    readonly DRIVER_VERIFICATION: 'DRIVER_VERIFICATION';
    readonly GENERAL: 'GENERAL';
};
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
export declare const AuditAction: {
    readonly CREATE: 'CREATE';
    readonly UPDATE: 'UPDATE';
    readonly DELETE: 'DELETE';
    readonly STATUS_CHANGE: 'STATUS_CHANGE';
    readonly ASSIGN: 'ASSIGN';
    readonly LOGIN: 'LOGIN';
    readonly PAYMENT: 'PAYMENT';
};
export type AuditAction = (typeof AuditAction)[keyof typeof AuditAction];
//# sourceMappingURL=enums.d.ts.map