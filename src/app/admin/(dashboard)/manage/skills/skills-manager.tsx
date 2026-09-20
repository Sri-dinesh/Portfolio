"use client";

import { CrudPage, inputCls, labelCls } from "@/components/admin/crud-page";
import { saveSkill, deleteSkill } from "@/app/admin/actions/content";
import type { SkillInput } from "@/lib/validation";

interface Item extends SkillInput {
  id: string;
}

const empty: Partial<Item> = {
  name: "",
  iconUrl: "",
  category: "",
  sortOrder: 0,
  isVisible: true,
};

export function SkillsManager({ items }: { items: Item[] }) {
  return (
    <CrudPage<Item>
      title="Skills"
      description="Skill badges shown in the skills section, in order."
      items={items}
      emptyDraft={empty}
      save={saveSkill}
      remove={deleteSkill}
      itemLabel={(i) => i.name}
      itemMeta={(i) => `${i.iconUrl}${i.isVisible ? "" : " · hidden"}`}
      renderForm={(d, onChange) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Name *</label>
            <input className={inputCls} value={d.name ?? ""} onChange={(e) => onChange({ name: e.target.value })} required />
          </div>
          <div>
            <label className={labelCls}>Icon URL (https) *</label>
            <input className={inputCls} type="url" value={d.iconUrl ?? ""} onChange={(e) => onChange({ iconUrl: e.target.value })} placeholder="https://cdn.simpleicons.org/react/a1a1a6" required />
          </div>
          <div>
            <label className={labelCls}>Category (optional)</label>
            <input className={inputCls} value={d.category ?? ""} onChange={(e) => onChange({ category: e.target.value })} />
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
