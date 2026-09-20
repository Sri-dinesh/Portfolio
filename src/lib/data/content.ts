import "server-only";
import { cache } from "react";
import { asc, desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { blogs, projects, skills, timelineItems } from "@/db/schema";
import { CACHE_TAGS } from "./site-config";

/* Keep public types identical to the old hardcoded interfaces so UI changes are minimal. */

export interface Project {
  id: string;
  title: string;
  description?: string;
  language?: string;
  demoLink?: string;
  codeLink?: string;
  imageUrl?: string;
  isFeatured: boolean;
}

export interface TimelineItem {
  id: string;
  type: "education" | "experience";
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
}

export interface Blog {
  slug: string;
  title: string;
  description: string;
  date: string;
  mediumLink?: string;
  imageUrl?: string;
  content: string;
}

async function fetchProjects(): Promise<Project[]> {
  try {
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.isVisible, true))
      .orderBy(asc(projects.sortOrder));
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      description: r.description ?? undefined,
      language: r.language ?? undefined,
      demoLink: r.demoUrl ?? undefined,
      codeLink: r.codeUrl ?? undefined,
      imageUrl: r.imageUrl ?? undefined,
      isFeatured: r.isFeatured,
    }));
  } catch (err) {
    console.error("[data] projects fetch failed:", err);
    return [];
  }
}

async function fetchSkills(): Promise<Skill[]> {
  try {
    const rows = await db
      .select()
      .from(skills)
      .where(eq(skills.isVisible, true))
      .orderBy(asc(skills.sortOrder));
    return rows.map((r) => ({ id: r.id, name: r.name, icon: r.iconUrl }));
  } catch (err) {
    console.error("[data] skills fetch failed:", err);
    return [];
  }
}

async function fetchTimeline(): Promise<TimelineItem[]> {
  try {
    const rows = await db
      .select()
      .from(timelineItems)
      .where(eq(timelineItems.isVisible, true))
      .orderBy(asc(timelineItems.sortOrder));
    return rows.map((r) => ({
      id: r.id,
      type: r.type,
      title: r.title,
      organization: r.organization,
      period: r.period,
      description: r.description,
      tags: r.tags ?? undefined,
    }));
  } catch (err) {
    console.error("[data] timeline fetch failed:", err);
    return [];
  }
}

async function fetchBlogs(): Promise<Blog[]> {
  try {
    const rows = await db
      .select()
      .from(blogs)
      .where(eq(blogs.isPublished, true))
      .orderBy(desc(blogs.date));
    return rows.map((r) => ({
      slug: r.slug,
      title: r.title,
      description: r.description,
      date: r.date.toISOString(),
      mediumLink: r.mediumUrl ?? undefined,
      imageUrl: r.imageUrl ?? undefined,
      content: r.content,
    }));
  } catch (err) {
    console.error("[data] blogs fetch failed:", err);
    return [];
  }
}

async function fetchBlogBySlug(slug: string): Promise<Blog | null> {
  const all = await fetchBlogs();
  return all.find((b) => b.slug === slug) ?? null;
}

export const getProjects = cache(() =>
  unstable_cache(fetchProjects, ["projects"], {
    tags: [CACHE_TAGS.projects],
    revalidate: 60,
  })(),
);

export const getSkills = cache(() =>
  unstable_cache(fetchSkills, ["skills"], {
    tags: [CACHE_TAGS.skills],
    revalidate: 60,
  })(),
);

export const getTimeline = cache(() =>
  unstable_cache(fetchTimeline, ["timeline"], {
    tags: [CACHE_TAGS.timeline],
    revalidate: 60,
  })(),
);

export const getBlogs = cache(() =>
  unstable_cache(fetchBlogs, ["blogs"], {
    tags: [CACHE_TAGS.blogs],
    revalidate: 60,
  })(),
);

export const getBlogBySlug = cache((slug: string) =>
  unstable_cache(
    async () => fetchBlogBySlug(slug),
    ["blog", slug],
    { tags: [CACHE_TAGS.blogs], revalidate: 60 },
  )(),
);
