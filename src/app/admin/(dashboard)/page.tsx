import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SECTIONS = [
  { href: "/admin/manage/projects", label: "Projects", desc: "Add, edit, reorder portfolio projects" },
  { href: "/admin/manage/experience", label: "Experience & Education", desc: "Timeline entries" },
  { href: "/admin/manage/skills", label: "Skills", desc: "Skill badges with icons" },
  { href: "/admin/manage/blogs", label: "Blogs", desc: "Write and publish blog posts" },
  { href: "/admin/manage/social", label: "Social Links", desc: "Contact and network links" },
  { href: "/admin/manage/site", label: "Site Config", desc: "SEO, author info, contact details" },
];

export default function AdminOverviewPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">Overview</h1>
      <p className="text-sm text-pearl/50 mb-8">
        Manage everything shown on your public portfolio. Changes go live within
        seconds.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SECTIONS.map(({ href, label, desc }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-xl bg-white/[0.02] border border-white/10 p-5 hover:border-emerald-500/30 hover:bg-emerald-500/[0.04] transition-colors"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">{label}</h2>
              <ArrowRight className="w-4 h-4 text-pearl/30 group-hover:text-emerald-400 transition-colors" />
            </div>
            <p className="text-xs text-pearl/50 mt-1.5">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
