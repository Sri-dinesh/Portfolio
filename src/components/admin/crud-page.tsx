"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";

const inputCls =
  "w-full rounded-md bg-white/[0.03] border border-white/10 px-3 py-2.5 text-sm text-alabaster placeholder:text-pearl/30 focus:outline-none focus:border-emerald-500/40 transition-colors";
const labelCls = "block text-[11px] uppercase tracking-widest text-pearl/50 mb-1.5";

export interface CrudPageProps<T extends { id?: string }> {
  title: string;
  description: string;
  items: T[];
  /** Render form fields for the entity; call onChange to update draft. */
  renderForm: (
    draft: Partial<T>,
    onChange: (patch: Partial<T>) => void,
  ) => React.ReactNode;
  emptyDraft: Partial<T>;
  save: (id: string | null, draft: T) => Promise<{ ok: boolean; error?: string; id?: string }>;
  remove: (id: string) => Promise<{ ok: boolean; error?: string }>;
  itemLabel: (item: T) => string;
  itemMeta?: (item: T) => string;
}

export function CrudPage<T extends { id?: string }>({
  title,
  description,
  items,
  renderForm,
  emptyDraft,
  save,
  remove,
  itemLabel,
  itemMeta,
}: CrudPageProps<T>) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState<Partial<T>>(emptyDraft);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const openNew = () => {
    setDraft(emptyDraft);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (item: T) => {
    setDraft({ ...item });
    setEditingId(item.id ?? null);
    setShowForm(true);
  };

  const handleSave = () => {
    startTransition(async () => {
      const result = await save(editingId, draft as T);
      if (result.ok) {
        toast.success(editingId ? "Updated" : "Created");
        setShowForm(false);
        router.refresh();
      } else {
        toast.error(result.error ?? "Save failed");
      }
    });
  };

  const handleDelete = (id: string) => {
    startTransition(async () => {
      const result = await remove(id);
      if (result.ok) {
        toast.success("Deleted");
        setConfirmId(null);
        router.refresh();
      } else {
        toast.error(result.error ?? "Delete failed");
      }
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <button
          onClick={openNew}
          className="flex items-center gap-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold px-4 py-2 transition-colors"
        >
          <Plus className="w-4 h-4" /> New
        </button>
      </div>
      <p className="text-sm text-pearl/50 mb-8">{description}</p>

      {showForm && (
        <div className="rounded-lg bg-white/[0.02] border border-white/10 p-6 mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">
              {editingId ? "Edit" : "New Entry"}
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="p-1 rounded-sm text-pearl/40 hover:text-alabaster"
              aria-label="Close form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {renderForm(draft, (patch) => setDraft((d) => ({ ...d, ...patch })))}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              disabled={pending}
              className="flex items-center gap-2 rounded-md bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black text-sm font-semibold px-5 py-2 transition-colors"
            >
              {pending && <Loader2 className="w-4 h-4 animate-spin" />}
              {editingId ? "Save Changes" : "Create"}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-md border border-white/10 text-sm text-pearl/60 hover:text-alabaster px-5 py-2 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {items.length === 0 && (
          <p className="text-sm text-pearl/40 py-8 text-center">
            Nothing here yet. Click <strong>New</strong> to add the first entry.
          </p>
        )}
        {items.map((item, i) => (
          <div
            key={item.id ?? i}
            className="flex items-center gap-3 rounded-lg bg-white/[0.02] border border-white/10 px-4 py-3"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{itemLabel(item)}</p>
              {itemMeta && (
                <p className="text-xs text-pearl/40 truncate mt-0.5">{itemMeta(item)}</p>
              )}
            </div>
            {confirmId === item.id ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-red-400">Delete?</span>
                <button
                  onClick={() => handleDelete(item.id!)}
                  disabled={pending}
                  className="text-xs font-semibold text-red-400 hover:text-red-300 px-2 py-1 rounded-sm bg-red-500/10 border border-red-500/20"
                >
                  Yes
                </button>
                <button
                  onClick={() => setConfirmId(null)}
                  className="text-xs text-pearl/50 hover:text-alabaster px-2 py-1"
                >
                  No
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEdit(item)}
                  className="p-2 rounded-md text-pearl/40 hover:text-emerald-400 hover:bg-white/[0.04] transition-colors"
                  aria-label="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setConfirmId(item.id!)}
                  className="p-2 rounded-md text-pearl/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export { inputCls, labelCls };
