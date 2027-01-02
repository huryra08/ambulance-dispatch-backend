import type { IQuery } from "../../interfaces";
export declare const getDemoAdminNotifications: (userId: string, query?: IQuery) => Promise<{
    id: string;
    type: import("../../../../prisma/generated/prisma/enums").NotificationType;
    title: string;
    message: string;
    isRead: boolean;
    meta: import("@prisma/client/runtime/client").JsonValue | null;
    userId: string;
    createdAt: Date;
}[]>;
declare const getMyNotifications: (userId: string, query: IQuery, isDemoAdmin?: boolean) => Promise<{
    data: {
        id: string;
        type: import("../../../../prisma/generated/prisma/enums").NotificationType;
        title: string;
        message: string;
        isRead: boolean;
        meta: import("@prisma/client/runtime/client").JsonValue | null;
        userId: string;
        createdAt: Date;
    }[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
    unreadCount: number;
}>;
declare const markAsRead: (userId: string, notificationId: string) => Promise<{
    id: string;
    type: import("../../../../prisma/generated/prisma/enums").NotificationType;
    title: string;
    message: string;
    isRead: boolean;
    meta: import("@prisma/client/runtime/client").JsonValue | null;
    userId: string;
    createdAt: Date;
}>;
declare const markAllAsRead: (userId: string) => Promise<null>;
export declare const NotificationService: {
    getDemoAdminNotifications: typeof getDemoAdminNotifications;
    getMyNotifications: typeof getMyNotifications;
    markAsRead: typeof markAsRead;
    markAllAsRead: typeof markAllAsRead;
};
export {};
//# sourceMappingURL=notification.service.d.ts.map