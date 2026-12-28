import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: 'User';
    readonly Notification: 'Notification';
    readonly AuditLog: 'AuditLog';
    readonly DriverProfile: 'DriverProfile';
    readonly Ambulance: 'Ambulance';
    readonly Hospital: 'Hospital';
    readonly EmergencyRequest: 'EmergencyRequest';
    readonly Payment: 'Payment';
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: 'ReadUncommitted';
    readonly ReadCommitted: 'ReadCommitted';
    readonly RepeatableRead: 'RepeatableRead';
    readonly Serializable: 'Serializable';
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: 'id';
    readonly name: 'name';
    readonly email: 'email';
    readonly phone: 'phone';
    readonly profileImage: 'profileImage';
    readonly password: 'password';
    readonly googleId: 'googleId';
    readonly authProvider: 'authProvider';
    readonly emailVerified: 'emailVerified';
    readonly role: 'role';
    readonly status: 'status';
    readonly needPasswordChange: 'needPasswordChange';
    readonly isDeleted: 'isDeleted';
    readonly deletedAt: 'deletedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const NotificationScalarFieldEnum: {
    readonly id: 'id';
    readonly type: 'type';
    readonly title: 'title';
    readonly message: 'message';
    readonly isRead: 'isRead';
    readonly meta: 'meta';
    readonly userId: 'userId';
    readonly createdAt: 'createdAt';
};
export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum];
export declare const AuditLogScalarFieldEnum: {
    readonly id: 'id';
    readonly action: 'action';
    readonly entityType: 'entityType';
    readonly entityId: 'entityId';
    readonly message: 'message';
    readonly meta: 'meta';
    readonly actorId: 'actorId';
    readonly createdAt: 'createdAt';
};
export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum];
export declare const DriverProfileScalarFieldEnum: {
    readonly id: 'id';
    readonly licenseNumber: 'licenseNumber';
    readonly licensePhoto: 'licensePhoto';
    readonly yearsOfExperience: 'yearsOfExperience';
    readonly verificationStatus: 'verificationStatus';
    readonly rejectionReason: 'rejectionReason';
    readonly reviewedById: 'reviewedById';
    readonly reviewedAt: 'reviewedAt';
    readonly availability: 'availability';
    readonly currentLat: 'currentLat';
    readonly currentLng: 'currentLng';
    readonly locationUpdatedAt: 'locationUpdatedAt';
    readonly isDeleted: 'isDeleted';
    readonly deletedAt: 'deletedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly userId: 'userId';
};
export type DriverProfileScalarFieldEnum = (typeof DriverProfileScalarFieldEnum)[keyof typeof DriverProfileScalarFieldEnum];
export declare const AmbulanceScalarFieldEnum: {
    readonly id: 'id';
    readonly plateNumber: 'plateNumber';
    readonly type: 'type';
    readonly status: 'status';
    readonly currentLat: 'currentLat';
    readonly currentLng: 'currentLng';
    readonly locationUpdatedAt: 'locationUpdatedAt';
    readonly isDeleted: 'isDeleted';
    readonly deletedAt: 'deletedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly driverId: 'driverId';
    readonly homeHospitalId: 'homeHospitalId';
};
export type AmbulanceScalarFieldEnum = (typeof AmbulanceScalarFieldEnum)[keyof typeof AmbulanceScalarFieldEnum];
export declare const HospitalScalarFieldEnum: {
    readonly id: 'id';
    readonly name: 'name';
    readonly address: 'address';
    readonly lat: 'lat';
    readonly lng: 'lng';
    readonly contactNumber: 'contactNumber';
    readonly hasEmergencyUnit: 'hasEmergencyUnit';
    readonly bedCapacity: 'bedCapacity';
    readonly isActive: 'isActive';
    readonly isDeleted: 'isDeleted';
    readonly deletedAt: 'deletedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type HospitalScalarFieldEnum = (typeof HospitalScalarFieldEnum)[keyof typeof HospitalScalarFieldEnum];
export declare const EmergencyRequestScalarFieldEnum: {
    readonly id: 'id';
    readonly callerId: 'callerId';
    readonly patientName: 'patientName';
    readonly patientPhone: 'patientPhone';
    readonly patientAge: 'patientAge';
    readonly patientGender: 'patientGender';
    readonly notes: 'notes';
    readonly pickupAddress: 'pickupAddress';
    readonly pickupLat: 'pickupLat';
    readonly pickupLng: 'pickupLng';
    readonly priority: 'priority';
    readonly status: 'status';
    readonly ambulanceId: 'ambulanceId';
    readonly driverId: 'driverId';
    readonly assignedById: 'assignedById';
    readonly assignedAt: 'assignedAt';
    readonly hospitalId: 'hospitalId';
    readonly driverEnRouteAt: 'driverEnRouteAt';
    readonly arrivedAtPickupAt: 'arrivedAtPickupAt';
    readonly patientOnboardAt: 'patientOnboardAt';
    readonly enRouteToHospitalAt: 'enRouteToHospitalAt';
    readonly arrivedAtHospitalAt: 'arrivedAtHospitalAt';
    readonly completedAt: 'completedAt';
    readonly cancelledById: 'cancelledById';
    readonly cancelReason: 'cancelReason';
    readonly cancelledAt: 'cancelledAt';
    readonly distanceKm: 'distanceKm';
    readonly fareAmount: 'fareAmount';
    readonly isDeleted: 'isDeleted';
    readonly deletedAt: 'deletedAt';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type EmergencyRequestScalarFieldEnum = (typeof EmergencyRequestScalarFieldEnum)[keyof typeof EmergencyRequestScalarFieldEnum];
export declare const PaymentScalarFieldEnum: {
    readonly id: 'id';
    readonly gateway: 'gateway';
    readonly status: 'status';
    readonly amount: 'amount';
    readonly currency: 'currency';
    readonly merchantInvoiceNumber: 'merchantInvoiceNumber';
    readonly bkashPaymentId: 'bkashPaymentId';
    readonly bkashTrxId: 'bkashTrxId';
    readonly sslTranId: 'sslTranId';
    readonly sslValId: 'sslValId';
    readonly sslCardType: 'sslCardType';
    readonly sslBankTranId: 'sslBankTranId';
    readonly payerName: 'payerName';
    readonly payerEmail: 'payerEmail';
    readonly payerPhone: 'payerPhone';
    readonly paidAt: 'paidAt';
    readonly gatewayInitResponse: 'gatewayInitResponse';
    readonly gatewayVerifyResponse: 'gatewayVerifyResponse';
    readonly failureReason: 'failureReason';
    readonly refundAmount: 'refundAmount';
    readonly refundReason: 'refundReason';
    readonly refundedAt: 'refundedAt';
    readonly emergencyRequestId: 'emergencyRequestId';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: 'asc';
    readonly desc: 'desc';
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: 'default';
    readonly insensitive: 'insensitive';
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: 'first';
    readonly last: 'last';
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map