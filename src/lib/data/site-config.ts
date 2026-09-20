import "server-only";
import { cache } from "react";
import { asc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { siteConfig, socialLinks } from "@/db/schema";

export const CACHE_TAGS = {
  siteConfig: "site-config",
  socialLinks: "social-links",
  projects: "projects",
  skills: "skills",
  timeline: "timeline",
  blogs: "blogs",
} as const;

export interface SiteConfigData {
  title: string;
  description: string;
  ogImage: string | null;
  twitterHandle: string | null;
  authorName: string;
  authorEmail: string;
  avatarUrl: string | null;
  heroTitle: string | null;
  heroDescription: string | null;
  locationCity: string | null;
  locationRegion: string | null;
  locationCountry: string | null;
  resumeUrl: string | null;
  phone: string | null;
}

export interface SocialLinkData {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon: string | null;
  isPrimary: boolean;
}

async function fetchSiteConfig(): Promise<SiteConfigData | null> {
  try {
    const rows = await db
      .select()
      .from(siteConfig)
      .where(eq(siteConfig.id, 1))
      .limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      title: row.title,
      description: row.description,
      ogImage: row.ogImage,
      twitterHandle: row.twitterHandle,
      authorName: row.authorName,
      authorEmail: row.authorEmail,
      avatarUrl: row.avatarUrl,
      heroTitle: row.heroTitle,
      heroDescription: row.heroDescription,
      locationCity: row.locationCity,
      locationRegion: row.locationRegion,
      locationCountry: row.locationCountry,
      resumeUrl: row.resumeUrl,
      phone: row.phone,
    };
  } catch (err) {
    console.error("[data] siteConfig fetch failed:", err);
    return null;
  }
}

async function fetchSocialLinks(): Promise<SocialLinkData[]> {
  try {
    return await db
      .select({
        id: socialLinks.id,
        platform: socialLinks.platform,
        label: socialLinks.label,
        url: socialLinks.url,
        icon: socialLinks.icon,
        isPrimary: socialLinks.isPrimary,
      })
      .from(socialLinks)
      .where(eq(socialLinks.isVisible, true))
      .orderBy(asc(socialLinks.sortOrder));
  } catch (err) {
    console.error("[data] socialLinks fetch failed:", err);
    return [];
  }
}

export const getSiteConfig = cache(() =>
  unstable_cache(fetchSiteConfig, ["site-config"], {
    tags: [CACHE_TAGS.siteConfig],
    revalidate: 60,
  })(),
);

export const getSocialLinks = cache(() =>
  unstable_cache(fetchSocialLinks, ["social-links"], {
    tags: [CACHE_TAGS.socialLinks],
    revalidate: 60,
  })(),
);
