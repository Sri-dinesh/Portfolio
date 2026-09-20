"use client";

import { CrudPage, inputCls, labelCls } from "@/components/admin/crud-page";
import { saveSocialLink, deleteSocialLink } from "@/app/admin/actions/content";
import type { SocialLinkInput } from "@/lib/validation";

interface Item extends SocialLinkInput {
  id: string;
}

const empty: Partial<Item> = {
  platform: "",
  label: "",
  url: "",
  icon: "",
  isPrimary: false,
  sortOrder: 0,
  isVisible: true,
};

export function SocialManager({ items }: { items: Item[] }) {
  return (
    <CrudPage<Item>
      title="Social Links"
      description="Contact and network links shown on the public site."
      items={items}
      emptyDraft={empty}
      save={saveSocialLink}
      remove={deleteSocialLink}
      itemLabel={(i) => i.label}
      itemMeta={(i) => `${i.url}${i.isVisible ? "" : " · hidden"}${i.isPrimary ? " · primary" : ""}`}
      renderForm={(d, onChange) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Platform *</label>
            <input className={inputCls} value={d.platform ?? ""} onChange={(e) => onChange({ platform: e.target.value })} placeholder="github, linkedin, email..." required />
          </div>
          <div>
            <label className={labelCls}>Label *</label>
            <input className={inputCls} value={d.label ?? ""} onChange={(e) => onChange({ label: e.target.value })} required />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>URL * (https, mailto, or tel)</label>
            <input className={inputCls} value={d.url ?? ""} onChange={(e) => onChange({ url: e.target.value })} required />
          </div>
          <div>
            <label className={labelCls}>Icon (lucide name)</label>
            <input className={inputCls} value={d.icon ?? ""} onChange={(e) => onChange({ icon: e.target.value })} placeholder="github / mail / smartphone" />
          </div>
          <div>
            <label className={labelCls}>Sort Order</label>
            <input className={inputCls} type="number" min={0} value={d.sortOrder ?? 0} onChange={(e) => onChange({ sortOrder: Number(e.target.value) })} />
          </div>
          <div className="flex items-end gap-6 pb-1 sm:col-span-2">
            <label className="flex items-center gap-2 text-sm text-pearl/70">
              <input type="checkbox" checked={d.isVisible ?? true} onChange={(e) => onChange({ isVisible: e.target.checked })} className="accent-emerald-500" />
              Visible
            </label>
            <label className="flex items-center gap-2 text-sm text-pearl/70">
              <input type="checkbox" checked={d.isPrimary ?? false} onChange={(e) => onChange({ isPrimary: e.target.checked })} className="accent-emerald-500" />
              Primary (highlighted)
            </label>
          </div>
        </div>
      )}
    />
  );
}
