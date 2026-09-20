"use client";

/* eslint-disable @typescript-eslint/no-misused-promises */
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { login, isSetupAvailable } from "../actions/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      // Check setup availability first (no admin exists yet -> show setup hint)
      const setupAvailable = await isSetupAvailable();
      if (setupAvailable) {
        router.push("/admin/setup");
        return;
      }

      const result = await login({ email, password });
      if (result.ok) {
        toast.success("Welcome back");
        router.push("/admin");
        router.refresh();
      } else {
        setError(result.error ?? "Login failed");
      }
    });
  };

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center mb-8">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <Lock className="w-6 h-6 text-emerald-400" />
          </div>
        </div>
        <h1 className="text-xl font-semibold text-alabaster text-center tracking-tight mb-2">
          Admin Access
        </h1>
        <p className="text-xs text-pearl/50 text-center mb-8">
          Restricted area. Authorized personnel only.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl bg-white/[0.02] border border-white/10 p-6"
        >
          {/* Honeypot — bots fill this, humans never see it */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            style={{ display: "none" }}
            aria-hidden="true"
          />

          <div>
            <label htmlFor="email" className="block text-[11px] uppercase tracking-widest text-pearl/50 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-alabaster placeholder:text-pearl/30 focus:outline-none focus:border-emerald-500/40 transition-colors"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-[11px] uppercase tracking-widest text-pearl/50 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-alabaster placeholder:text-pearl/30 focus:outline-none focus:border-emerald-500/40 transition-colors"
              placeholder="••••••••••••"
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
            {pending ? "Verifying…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
