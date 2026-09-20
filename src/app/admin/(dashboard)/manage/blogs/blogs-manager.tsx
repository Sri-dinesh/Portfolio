"use client";

import { CrudPage, inputCls, labelCls } from "@/components/admin/crud-page";
import { saveBlog, deleteBlog } from "@/app/admin/actions/content";
import type { BlogInput } from "@/lib/validation";

interface Item extends BlogInput {
  id: string;
}

const empty: Partial<Item> = {
  slug: "",
  title: "",
  description: "",
  content: "",
  date: new Date().toISOString().slice(0, 10),
  mediumUrl: "",
  imageUrl: "",
  isPublished: false,
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function BlogsManager({ items }: { items: Item[] }) {
  return (
    <CrudPage<Item>
      title="Blogs"
      description="Blog posts. Only published posts appear on the public site."
      items={items}
      emptyDraft={empty}
      save={saveBlog}
      remove={deleteBlog}
      itemLabel={(i) => i.title}
      itemMeta={(i) => `/${i.slug} · ${i.date.slice(0, 10)}${i.isPublished ? "" : " · draft"}`}
      renderForm={(d, onChange) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls}>Title *</label>
            <input
              className={inputCls}
              value={d.title ?? ""}
              onChange={(e) => {
                const title = e.target.value;
                // Auto-generate slug only while creating new posts
                onChange(!d.id ? { title, slug: slugify(title) } : { title });
              }}
              required
            />
          </div>
          <div>
            <label className={labelCls}>Slug * (kebab-case)</label>
            <input className={inputCls} value={d.slug ?? ""} onChange={(e) => onChange({ slug: e.target.value })} required />
          </div>
          <div>
            <label className={labelCls}>Date *</label>
            <input
              className={inputCls}
              type="date"
              value={typeof d.date === "string" ? d.date.slice(0, 10) : ""}
              onChange={(e) => onChange({ date: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Description *</label>
            <textarea className={inputCls} rows={2} value={d.description ?? ""} onChange={(e) => onChange({ description: e.target.value })} required />
          </div>
          <div>
            <label className={labelCls}>Medium URL (https)</label>
            <input className={inputCls} type="url" value={d.mediumUrl ?? ""} onChange={(e) => onChange({ mediumUrl: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Image URL (https or /images/...)</label>
            <input className={inputCls} value={d.imageUrl ?? ""} onChange={(e) => onChange({ imageUrl: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Content (Markdown) *</label>
            <textarea
              className={`${inputCls} font-mono text-[13px] leading-relaxed`}
              rows={16}
              value={d.content ?? ""}
              onChange={(e) => onChange({ content: e.target.value })}
              required
            />
          </div>
          <div className="flex items-end pb-1">
            <label className="flex items-center gap-2 text-sm text-pearl/70">
              <input type="checkbox" checked={d.isPublished ?? false} onChange={(e) => onChange({ isPublished: e.target.checked })} className="accent-emerald-500" />
              Published
            </label>
          </div>
        </div>
      )}
    />
  );
}
