import { NotificationType } from "../../../prisma/generated/prisma/enums";
interface ICreateNotification {
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    meta?: Record<string, unknown>;
}
export declare const createNotification: (payload: ICreateNotification) => Promise<void>;
export declare const createAdminNotifications: (payload: Omit<ICreateNotification, "userId">) => Promise<void>;
export {};
//# sourceMappingURL=notify.d.ts.map