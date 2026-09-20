"use client";

/* eslint-disable @typescript-eslint/no-misused-promises, @typescript-eslint/no-floating-promises */
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { setupAdmin, isSetupAvailable } from "../actions/auth";

export default function AdminSetupPage() {
  const router = useRouter();
  const [setupKey, setSetupKey] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    isSetupAvailable().then((available) => {
      if (!available) router.replace("/admin/login");
      else setChecking(false);
    });
  }, [router]);

  if (checking) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await setupAdmin({ setupKey, email, password });
      if (result.ok) {
        toast.success("Admin created. Please sign in.");
        router.push("/admin/login");
      } else {
        setError(result.error ?? "Setup failed");
      }
    });
  };

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center mb-8">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
          </div>
        </div>
        <h1 className="text-xl font-semibold text-alabaster text-center tracking-tight mb-2">
          First-Time Setup
        </h1>
        <p className="text-xs text-pearl/50 text-center mb-8">
          Create the admin account. This page is disabled after setup.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl bg-white/[0.02] border border-white/10 p-6"
        >
          <div>
            <label htmlFor="setupKey" className="block text-[11px] uppercase tracking-widest text-pearl/50 mb-2">
              Setup Key
            </label>
            <input
              id="setupKey"
              type="password"
              required
              value={setupKey}
              onChange={(e) => setSetupKey(e.target.value)}
              className="w-full rounded-lg bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-alabaster focus:outline-none focus:border-emerald-500/40 transition-colors"
              placeholder="ADMIN_SETUP_KEY env var"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-[11px] uppercase tracking-widest text-pearl/50 mb-2">
              Admin Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-alabaster focus:outline-none focus:border-emerald-500/40 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-[11px] uppercase tracking-widest text-pearl/50 mb-2">
              Password (min 12 chars, mixed case + digit + symbol)
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={12}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-alabaster focus:outline-none focus:border-emerald-500/40 transition-colors"
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black text-sm font-semibold py-3 transition-colors"
          >
            {pending && <Loader2 className="w-4 h-4 animate-spin" />}
            {pending ? "Creating…" : "Create Admin"}
          </button>
        </form>
      </div>
    </div>
  );
}
