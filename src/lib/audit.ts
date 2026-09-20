import "server-only";
import { db } from "@/db";
import { auditLogs } from "@/db/schema";
import { hashIp } from "./password";

export interface AuditEntry {
  actorEmail: string;
  action: string;
  entityId?: string;
  changes?: unknown;
  ip?: string | null;
}

/** Record an admin mutation. Never stores credentials or sensitive values. */
export async function writeAudit(entry: AuditEntry): Promise<void> {
  try {
    await db.insert(auditLogs).values({
      actorEmail: entry.actorEmail,
      action: entry.action,
      entityId: entry.entityId ?? null,
      changes: (entry.changes as Record<string, unknown>) ?? null,
      ipHash: hashIp(entry.ip ?? null),
    });
  } catch (err) {
    // Audit failures must never break the user flow; log server-side only.
    console.error("[audit] failed to write entry:", err);
  }
}
