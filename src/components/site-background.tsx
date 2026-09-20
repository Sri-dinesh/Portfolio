"use client";

import { usePathname } from "next/navigation";
import { ParticlesOcean } from "@/components/particles-ocean";

/**
 * Renders the animated ocean background everywhere EXCEPT /admin,
 * where a clean, distraction-free (and fingerprint-light) surface is preferred.
 */
export function SiteBackground() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <ParticlesOcean />
      <div className="absolute inset-0 bg-[radial-gradient(#a1a1a6_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
    </>
  );
}
