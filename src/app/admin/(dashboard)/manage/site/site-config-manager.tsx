"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { saveSiteConfig } from "@/app/admin/actions/content";
import type { SiteConfigInput } from "@/lib/validation";

const inputCls =
  "w-full rounded-md bg-white/[0.03] border border-white/10 px-3 py-2.5 text-sm text-alabaster placeholder:text-pearl/30 focus:outline-none focus:border-emerald-500/40 transition-colors";
const labelCls = "block text-[11px] uppercase tracking-widest text-pearl/50 mb-1.5";

export function SiteConfigManager({
  initial,
}: {
  initial: SiteConfigInput | null;
}) {
  const [draft, setDraft] = useState<Partial<SiteConfigInput>>(initial ?? {});
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleSave = () => {
    startTransition(async () => {
      const result = await saveSiteConfig(draft);
      if (result.ok) {
        toast.success("Site config saved");
        router.refresh();
      } else {
        toast.error(result.error ?? "Save failed");
      }
    });
  };

  const set = (patch: Partial<SiteConfigInput>) =>
    setDraft((d) => ({ ...d, ...patch }));

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">Site Config</h1>
      <p className="text-sm text-pearl/50 mb-8">
        SEO metadata, author info, and contact details used across the site.
      </p>

      <div className="rounded-lg bg-white/[0.02] border border-white/10 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelCls}>Title (SEO) *</label>
          <input className={inputCls} value={draft.title ?? ""} onChange={(e) => set({ title: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Description (SEO) *</label>
          <textarea className={inputCls} rows={3} value={draft.description ?? ""} onChange={(e) => set({ description: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Author Name *</label>
          <input className={inputCls} value={draft.authorName ?? ""} onChange={(e) => set({ authorName: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Author Email *</label>
          <input className={inputCls} type="email" value={draft.authorEmail ?? ""} onChange={(e) => set({ authorEmail: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Avatar URL (https)</label>
          <input className={inputCls} type="url" value={draft.avatarUrl ?? ""} onChange={(e) => set({ avatarUrl: e.target.value })} placeholder="https://avatars.githubusercontent.com/u/..." />
        </div>
        <div>
          <label className={labelCls}>Hero Title</label>
          <input className={inputCls} value={draft.heroTitle ?? ""} onChange={(e) => set({ heroTitle: e.target.value })} placeholder="Full-Stack Developer" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Hero Description</label>
          <textarea className={inputCls} rows={2} value={draft.heroDescription ?? ""} onChange={(e) => set({ heroDescription: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>OG Image</label>
          <input className={inputCls} value={draft.ogImage ?? ""} onChange={(e) => set({ ogImage: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Twitter Handle</label>
          <input className={inputCls} value={draft.twitterHandle ?? ""} onChange={(e) => set({ twitterHandle: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>City</label>
          <input className={inputCls} value={draft.locationCity ?? ""} onChange={(e) => set({ locationCity: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Region</label>
          <input className={inputCls} value={draft.locationRegion ?? ""} onChange={(e) => set({ locationRegion: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Country</label>
          <input className={inputCls} value={draft.locationCountry ?? ""} onChange={(e) => set({ locationCountry: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Resume URL (https)</label>
          <input className={inputCls} type="url" value={draft.resumeUrl ?? ""} onChange={(e) => set({ resumeUrl: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Phone</label>
          <input className={inputCls} value={draft.phone ?? ""} onChange={(e) => set({ phone: e.target.value })} />
        </div>

        <div className="sm:col-span-2 pt-2">
          <button
            onClick={handleSave}
            disabled={pending}
            className="flex items-center gap-2 rounded-md bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black text-sm font-semibold px-5 py-2.5 transition-colors"
          >
            {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Config
          </button>
        </div>
      </div>
    </div>
  );
}
