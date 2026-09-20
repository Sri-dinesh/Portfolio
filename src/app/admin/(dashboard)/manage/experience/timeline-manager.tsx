"use client";

import { CrudPage, inputCls, labelCls } from "@/components/admin/crud-page";
import { saveTimelineItem, deleteTimelineItem } from "@/app/admin/actions/content";
import type { TimelineItemInput } from "@/lib/validation";

interface Item extends TimelineItemInput {
  id: string;
}

const empty: Partial<Item> = {
  type: "experience",
  title: "",
  organization: "",
  period: "",
  description: "",
  tags: [],
  sortOrder: 0,
  isVisible: true,
};

export function TimelineManager({ items }: { items: Item[] }) {
  return (
    <CrudPage<Item>
      title="Experience & Education"
      description="Timeline entries shown in the experience section."
      items={items}
      emptyDraft={empty}
      save={saveTimelineItem}
      remove={deleteTimelineItem}
      itemLabel={(i) => `${i.title} — ${i.organization}`}
      itemMeta={(i) => `${i.type} · ${i.period}${i.isVisible ? "" : " · hidden"}`}
      renderForm={(d, onChange) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Type</label>
            <select
              className={inputCls}
              value={d.type ?? "experience"}
              onChange={(e) => onChange({ type: e.target.value as "education" | "experience" })}
            >
              <option value="experience">Experience</option>
              <option value="education">Education</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Period *</label>
            <input className={inputCls} value={d.period ?? ""} onChange={(e) => onChange({ period: e.target.value })} placeholder="Feb 2026 - Present" required />
          </div>
          <div>
            <label className={labelCls}>Title *</label>
            <input className={inputCls} value={d.title ?? ""} onChange={(e) => onChange({ title: e.target.value })} required />
          </div>
          <div>
            <label className={labelCls}>Organization *</label>
            <input className={inputCls} value={d.organization ?? ""} onChange={(e) => onChange({ organization: e.target.value })} required />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Description *</label>
            <textarea className={inputCls} rows={3} value={d.description ?? ""} onChange={(e) => onChange({ description: e.target.value })} required />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Tags (comma separated)</label>
            <input
              className={inputCls}
              value={(d.tags ?? []).join(", ")}
              onChange={(e) =>
                onChange({
                  tags: e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Sort Order</label>
            <input className={inputCls} type="number" min={0} value={d.sortOrder ?? 0} onChange={(e) => onChange({ sortOrder: Number(e.target.value) })} />
          </div>
          <div className="flex items-end pb-1">
            <label className="flex items-center gap-2 text-sm text-pearl/70">
              <input type="checkbox" checked={d.isVisible ?? true} onChange={(e) => onChange({ isVisible: e.target.checked })} className="accent-emerald-500" />
              Visible
            </label>
          </div>
        </div>
      )}
    />
  );
}
