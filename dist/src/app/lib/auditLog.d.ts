import { AuditAction } from "../../../prisma/generated/prisma/enums";
interface IWriteAuditLog {
    actorId?: string | null;
    action: AuditAction;
    entityType: string;
    entityId?: string | null;
    message: string;
    meta?: Record<string, unknown>;
}
export declare const writeAuditLog: (payload: IWriteAuditLog) => Promise<void>;
export {};
//# sourceMappingURL=auditLog.d.ts.map