"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderGit2,
  GitCommitVertical,
  Wrench,
  FileText,
  Settings,
  Link2,
  ScrollText,
  LogOut,
} from "lucide-react";
import { logout } from "@/app/admin/actions/auth";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/manage/projects", label: "Projects", icon: FolderGit2 },
  { href: "/admin/manage/experience", label: "Experience", icon: GitCommitVertical },
  { href: "/admin/manage/skills", label: "Skills", icon: Wrench },
  { href: "/admin/manage/blogs", label: "Blogs", icon: FileText },
  { href: "/admin/manage/social", label: "Social Links", icon: Link2 },
  { href: "/admin/manage/site", label: "Site Config", icon: Settings },
  { href: "/admin/audit", label: "Audit Log", icon: ScrollText },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-obsidian text-alabaster flex">
      <aside className="w-56 shrink-0 border-r border-white/5 p-4 hidden md:flex flex-col">
        <div className="text-sm font-semibold tracking-tight mb-6 px-2">
          Portfolio<span className="text-emerald-400">.admin</span>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors ${
                  active
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-pearl/60 hover:text-alabaster hover:bg-white/[0.04] border border-transparent"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </nav>
        <form action={logout}>
          <button
            type="submit"
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-[13px] text-pearl/60 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </form>
      </aside>

      <main className="flex-1 p-6 lg:p-10 max-w-5xl">
        {/* Mobile nav */}
        <div className="md:hidden flex gap-2 overflow-x-auto pb-4 mb-2">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-pearl/70 whitespace-nowrap"
            >
              {label}
            </Link>
          ))}
        </div>
        {children}
      </main>
    </div>
  );
}
