"use client";

import { CrudPage, inputCls, labelCls } from "@/components/admin/crud-page";
import { saveProject, deleteProject } from "@/app/admin/actions/content";
import type { ProjectInput } from "@/lib/validation";

interface Item extends ProjectInput {
  id: string;
}

const empty: Partial<Item> = {
  title: "",
  description: "",
  language: "",
  demoUrl: "",
  codeUrl: "",
  imageUrl: "",
  isFeatured: false,
  sortOrder: 0,
  isVisible: true,
};

export function ProjectsManager({ items }: { items: Item[] }) {
  return (
    <CrudPage<Item>
      title="Projects"
      description="Portfolio projects shown on the home page, in order."
      items={items}
      emptyDraft={empty}
      save={saveProject}
      remove={deleteProject}
      itemLabel={(i) => i.title}
      itemMeta={(i) => [i.language, i.isVisible ? undefined : "hidden", i.isFeatured ? "featured" : undefined].filter(Boolean).join(" · ")}
      renderForm={(d, onChange) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls}>Title *</label>
            <input className={inputCls} value={d.title ?? ""} onChange={(e) => onChange({ title: e.target.value })} required />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Description</label>
            <textarea className={inputCls} rows={3} value={d.description ?? ""} onChange={(e) => onChange({ description: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Languages / Tech (comma separated)</label>
            <input className={inputCls} value={d.language ?? ""} onChange={(e) => onChange({ language: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Demo URL (https)</label>
            <input className={inputCls} type="url" value={d.demoUrl ?? ""} onChange={(e) => onChange({ demoUrl: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Code URL (https)</label>
            <input className={inputCls} type="url" value={d.codeUrl ?? ""} onChange={(e) => onChange({ codeUrl: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Image URL (https or /images/...)</label>
            <input className={inputCls} value={d.imageUrl ?? ""} onChange={(e) => onChange({ imageUrl: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Sort Order</label>
            <input className={inputCls} type="number" min={0} value={d.sortOrder ?? 0} onChange={(e) => onChange({ sortOrder: Number(e.target.value) })} />
          </div>
          <div className="flex items-end gap-6 pb-1">
            <label className="flex items-center gap-2 text-sm text-pearl/70">
              <input type="checkbox" checked={d.isVisible ?? true} onChange={(e) => onChange({ isVisible: e.target.checked })} className="accent-emerald-500" />
              Visible
            </label>
            <label className="flex items-center gap-2 text-sm text-pearl/70">
              <input type="checkbox" checked={d.isFeatured ?? false} onChange={(e) => onChange({ isFeatured: e.target.checked })} className="accent-emerald-500" />
              Featured
            </label>
          </div>
        </div>
      )}
    />
  );
}
