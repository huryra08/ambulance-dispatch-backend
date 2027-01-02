declare const updateMyProfile: (userId: string, payload: {
    name?: string;
    phone?: string;
}) => Promise<{
    id: string;
    name: string;
    email: string;
    phone: string | null;
    profileImage: string | null;
    googleId: string | null;
    authProvider: import("../../../../prisma/generated/prisma/enums").AuthProvider;
    emailVerified: boolean;
    role: import("../../../../prisma/generated/prisma/enums").Role;
    status: import("../../../../prisma/generated/prisma/enums").UserStatus;
    needPasswordChange: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const getMyNotifications: (userId: string, isDemoAdmin?: boolean) => Promise<{
    id: string;
    type: import("../../../../prisma/generated/prisma/enums").NotificationType;
    title: string;
    message: string;
    isRead: boolean;
    meta: import("@prisma/client/runtime/client").JsonValue | null;
    userId: string;
    createdAt: Date;
}[]>;
declare const markNotificationRead: (userId: string, notificationId: string) => Promise<{
    id: string;
    type: import("../../../../prisma/generated/prisma/enums").NotificationType;
    title: string;
    message: string;
    isRead: boolean;
    meta: import("@prisma/client/runtime/client").JsonValue | null;
    userId: string;
    createdAt: Date;
}>;
declare const updateMyAvatar: (userId: string, file?: Express.Multer.File) => Promise<{
    id: string;
    name: string;
    email: string;
    phone: string | null;
    profileImage: string | null;
    googleId: string | null;
    authProvider: import("../../../../prisma/generated/prisma/enums").AuthProvider;
    emailVerified: boolean;
    role: import("../../../../prisma/generated/prisma/enums").Role;
    status: import("../../../../prisma/generated/prisma/enums").UserStatus;
    needPasswordChange: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const UserService: {
    updateMyProfile: typeof updateMyProfile;
    updateMyAvatar: typeof updateMyAvatar;
    getMyNotifications: typeof getMyNotifications;
    markNotificationRead: typeof markNotificationRead;
};
export {};
//# sourceMappingURL=user.service.d.ts.map