import { desc } from "drizzle-orm";
import { db } from "@/db";
import { auditLogs } from "@/db/schema";
import { ScrollText } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AuditPage() {
  const entries = await db
    .select()
    .from(auditLogs)
    .orderBy(desc(auditLogs.createdAt))
    .limit(200);

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <ScrollText className="w-5 h-5 text-emerald-400" />
        <h1 className="text-2xl font-semibold tracking-tight">Audit Log</h1>
      </div>
      <p className="text-sm text-pearl/50 mb-8">
        Last 200 admin actions. IPs are stored salted &amp; hashed.
      </p>

      <div className="space-y-2">
        {entries.length === 0 && (
          <p className="text-sm text-pearl/40 py-8 text-center">No entries yet.</p>
        )}
        {entries.map((e) => (
          <div
            key={e.id}
            className="rounded-lg bg-white/[0.02] border border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
          >
            <span className="text-xs font-mono text-pearl/40 w-40 shrink-0">
              {e.createdAt.toISOString().replace("T", " ").slice(0, 19)}
            </span>
            <span className="text-[13px] font-medium text-emerald-400/90 w-44 shrink-0 truncate">
              {e.action}
            </span>
            <span className="text-xs text-pearl/60 truncate">{e.actorEmail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
