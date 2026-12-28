import type { IChangePasswordPayload, IForgotPasswordPayload, IGoogleLoginPayload, ILoginUserPayload, IRegisterUserPayload, IRequestUser, IResetPasswordPayload, IVerifyEmailPayload } from "./auth.interface";
import { AuthProvider, Role, UserStatus } from "../../../../prisma/generated/prisma/enums";
declare const registerUser: (payload: IRegisterUserPayload) => Promise<void>;
declare const verifyEmail: (payload: IVerifyEmailPayload) => Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        name: string;
        email: string;
        phone: string | null;
        profileImage: string | null;
        googleId: string | null;
        authProvider: AuthProvider;
        emailVerified: boolean;
        role: Role;
        status: UserStatus;
        needPasswordChange: boolean;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    };
}>;
declare const loginUser: (payload: ILoginUserPayload) => Promise<{
    accessToken: string;
    refreshToken: string;
}>;
declare const getMe: (requestUser: IRequestUser) => Promise<{
    driver: ({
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
} & {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    profileImage: string | null;
    googleId: string | null;
    authProvider: AuthProvider;
    emailVerified: boolean;
    role: Role;
    status: UserStatus;
    needPasswordChange: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const refreshToken: (token: string) => Promise<{
    accessToken: string;
    refreshToken: string;
}>;
declare const googleLogin: (payload: IGoogleLoginPayload) => Promise<{
    accessToken: string;
    refreshToken: string;
}>;
declare const forgotPassword: (payload: IForgotPasswordPayload) => Promise<void>;
declare const resetPassword: (payload: IResetPasswordPayload) => Promise<void>;
declare const changePassword: (requestUser: IRequestUser, payload: IChangePasswordPayload) => Promise<void>;
export declare const AuthService: {
    registerUser: typeof registerUser;
    verifyEmail: typeof verifyEmail;
    loginUser: typeof loginUser;
    getMe: typeof getMe;
    refreshToken: typeof refreshToken;
    googleLogin: typeof googleLogin;
    forgotPassword: typeof forgotPassword;
    resetPassword: typeof resetPassword;
    changePassword: typeof changePassword;
};
export {};
//# sourceMappingURL=auth.service.d.ts.map