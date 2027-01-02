import type { IQuery } from "../../interfaces";
import { UserStatus } from "../../../../prisma/generated/prisma/client";
import type { IAssignAmbulancePayload } from "../emergencyRequest/emergencyRequest.interface";
declare const getDashboardStats: (isDemo?: boolean) => Promise<{
    totalUsers: number;
    totalDrivers: number;
    totalAmbulances: number;
    availableAmbulances: number;
    totalHospitals: number;
    totalCompletedTrips: number;
    totalRevenue: number | import("@prisma/client-runtime-utils").Decimal;
    pendingDriverVerifications: number;
    requestsByStatus: {
        status: import("../../../../prisma/generated/prisma/enums").RequestStatus;
        count: number;
    }[];
    activeRequestsByPriority: {
        priority: import("../../../../prisma/generated/prisma/enums").RequestPriority;
        count: number;
    }[];
}>;
declare const getDispatchDashboard: (query: IQuery, isDemo?: boolean) => Promise<{
    requests: ({
        caller: {
            email: string;
            id: string;
            name: string;
            phone: string | null;
        };
    } & {
        id: string;
        callerId: string;
        patientName: string;
        patientPhone: string;
        patientAge: number | null;
        patientGender: import("../../../../prisma/generated/prisma/enums").Gender | null;
        notes: string | null;
        pickupAddress: string;
        pickupLat: number;
        pickupLng: number;
        priority: import("../../../../prisma/generated/prisma/enums").RequestPriority;
        status: import("../../../../prisma/generated/prisma/enums").RequestStatus;
        ambulanceId: string | null;
        driverId: string | null;
        assignedById: string | null;
        assignedAt: Date | null;
        hospitalId: string | null;
        driverEnRouteAt: Date | null;
        arrivedAtPickupAt: Date | null;
        patientOnboardAt: Date | null;
        enRouteToHospitalAt: Date | null;
        arrivedAtHospitalAt: Date | null;
        completedAt: Date | null;
        cancelledById: string | null;
        cancelReason: string | null;
        cancelledAt: Date | null;
        distanceKm: import("@prisma/client-runtime-utils").Decimal | null;
        fareAmount: import("@prisma/client-runtime-utils").Decimal | null;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    })[];
    availableAmbulances: ({
        driver: ({
            user: {
                email: string;
                id: string;
                name: string;
                phone: string | null;
            };
        } & {
            id: string;
            licenseNumber: string;
            licensePhoto: string | null;
            yearsOfExperience: number;
            verificationStatus: import("../../../../prisma/generated/prisma/enums").DriverVerificationStatus;
            rejectionReason: string | null;
            reviewedById: string | null;
            reviewedAt: Date | null;
            availability: import("../../../../prisma/generated/prisma/enums").DriverAvailability;
            currentLat: number | null;
            currentLng: number | null;
            locationUpdatedAt: Date | null;
            isDeleted: boolean;
            deletedAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
        }) | null;
        homeHospital: {
            address: string;
            id: string;
            name: string;
        } | null;
    } & {
        id: string;
        plateNumber: string;
        type: import("../../../../prisma/generated/prisma/enums").AmbulanceType;
        status: import("../../../../prisma/generated/prisma/enums").AmbulanceStatus;
        currentLat: number | null;
        currentLng: number | null;
        locationUpdatedAt: Date | null;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        driverId: string | null;
        homeHospitalId: string | null;
    })[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
declare const assignAmbulance: (requestId: string, adminId: string, payload: IAssignAmbulancePayload) => Promise<{
    ambulance: {
        id: string;
        plateNumber: string;
        type: import("../../../../prisma/generated/prisma/enums").AmbulanceType;
        status: import("../../../../prisma/generated/prisma/enums").AmbulanceStatus;
        currentLat: number | null;
        currentLng: number | null;
        locationUpdatedAt: Date | null;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        driverId: string | null;
        homeHospitalId: string | null;
    } | null;
    caller: {
        email: string;
        id: string;
        name: string;
        phone: string | null;
    };
    driver: ({
        user: {
            email: string;
            id: string;
            name: string;
            phone: string | null;
        };
    } & {
        id: string;
        licenseNumber: string;
        licensePhoto: string | null;
        yearsOfExperience: number;
        verificationStatus: import("../../../../prisma/generated/prisma/enums").DriverVerificationStatus;
        rejectionReason: string | null;
        reviewedById: string | null;
        reviewedAt: Date | null;
        availability: import("../../../../prisma/generated/prisma/enums").DriverAvailability;
        currentLat: number | null;
        currentLng: number | null;
        locationUpdatedAt: Date | null;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }) | null;
    hospital: {
        id: string;
        name: string;
        address: string;
        lat: number;
        lng: number;
        contactNumber: string;
        hasEmergencyUnit: boolean;
        bedCapacity: number;
        isActive: boolean;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
    payment: {
        id: string;
        gateway: import("../../../../prisma/generated/prisma/enums").PaymentGateway;
        status: import("../../../../prisma/generated/prisma/enums").PaymentStatus;
        amount: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        merchantInvoiceNumber: string;
        bkashPaymentId: string | null;
        bkashTrxId: string | null;
        sslTranId: string | null;
        sslValId: string | null;
        sslCardType: string | null;
        sslBankTranId: string | null;
        payerName: string | null;
        payerEmail: string | null;
        payerPhone: string | null;
        paidAt: Date | null;
        gatewayInitResponse: import("@prisma/client/runtime/client").JsonValue | null;
        gatewayVerifyResponse: import("@prisma/client/runtime/client").JsonValue | null;
        failureReason: string | null;
        refundAmount: import("@prisma/client-runtime-utils").Decimal | null;
        refundReason: string | null;
        refundedAt: Date | null;
        emergencyRequestId: string;
        createdAt: Date;
        updatedAt: Date;
    } | null;
} & {
    id: string;
    callerId: string;
    patientName: string;
    patientPhone: string;
    patientAge: number | null;
    patientGender: import("../../../../prisma/generated/prisma/enums").Gender | null;
    notes: string | null;
    pickupAddress: string;
    pickupLat: number;
    pickupLng: number;
    priority: import("../../../../prisma/generated/prisma/enums").RequestPriority;
    status: import("../../../../prisma/generated/prisma/enums").RequestStatus;
    ambulanceId: string | null;
    driverId: string | null;
    assignedById: string | null;
    assignedAt: Date | null;
    hospitalId: string | null;
    driverEnRouteAt: Date | null;
    arrivedAtPickupAt: Date | null;
    patientOnboardAt: Date | null;
    enRouteToHospitalAt: Date | null;
    arrivedAtHospitalAt: Date | null;
    completedAt: Date | null;
    cancelledById: string | null;
    cancelReason: string | null;
    cancelledAt: Date | null;
    distanceKm: import("@prisma/client-runtime-utils").Decimal | null;
    fareAmount: import("@prisma/client-runtime-utils").Decimal | null;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const getAuditLogs: (query: IQuery, isDemo?: boolean) => Promise<{
    data: ({
        actor: {
            email: string;
            id: string;
            name: string;
            phone: string | null;
            role: import("../../../../prisma/generated/prisma/enums").Role;
        } | null;
    } & {
        id: string;
        action: import("../../../../prisma/generated/prisma/enums").AuditAction;
        entityType: string;
        entityId: string | null;
        message: string;
        meta: import("@prisma/client/runtime/client").JsonValue | null;
        actorId: string | null;
        createdAt: Date;
    })[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
declare const getAllUsers: (query: IQuery, isDemo?: boolean) => Promise<{
    data: {
        id: string;
        name: string;
        email: string;
        phone: string | null;
        profileImage: string | null;
        googleId: string | null;
        authProvider: import("../../../../prisma/generated/prisma/enums").AuthProvider;
        emailVerified: boolean;
        role: import("../../../../prisma/generated/prisma/enums").Role;
        status: UserStatus;
        needPasswordChange: boolean;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
declare const updateUserStatus: (userId: string, status: UserStatus, adminId: string) => Promise<{
    id: string;
    name: string;
    email: string;
    phone: string | null;
    profileImage: string | null;
    googleId: string | null;
    authProvider: import("../../../../prisma/generated/prisma/enums").AuthProvider;
    emailVerified: boolean;
    role: import("../../../../prisma/generated/prisma/enums").Role;
    status: UserStatus;
    needPasswordChange: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const AdminService: {
    getDashboardStats: typeof getDashboardStats;
    getDispatchDashboard: typeof getDispatchDashboard;
    assignAmbulance: typeof assignAmbulance;
    getAuditLogs: typeof getAuditLogs;
    getAllUsers: typeof getAllUsers;
    updateUserStatus: typeof updateUserStatus;
};
export {};
//# sourceMappingURL=admin.service.d.ts.map