"use server";

import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { eq, asc } from "drizzle-orm";
import { db } from "@/db";
import { blogs, projects, skills, timelineItems, siteConfig, socialLinks } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";
import { CACHE_TAGS } from "@/lib/data/site-config";
import {
  blogSchema,
  projectSchema,
  skillSchema,
  timelineItemSchema,
  siteConfigSchema,
  socialLinkSchema,
} from "@/lib/validation";
import type {
  BlogInput,
  ProjectInput,
  SkillInput,
  TimelineItemInput,
  SiteConfigInput,
  SocialLinkInput,
} from "@/lib/validation";

export interface MutationResult {
  ok: boolean;
  error?: string;
  id?: string;
}

function safeError(err: unknown): MutationResult {
  console.error("[action] mutation failed:", err);
  return { ok: false, error: "Something went wrong. Please try again." };
}

async function audit(
  actor: string,
  action: string,
  entityId?: string,
  changes?: unknown,
) {
  const h = await headers();
  const fwd = h.get("x-forwarded-for");
  await writeAudit({
    actorEmail: actor,
    action,
    entityId,
    changes,
    ip: fwd ? fwd.split(",")[0].trim() : h.get("x-real-ip"),
  });
}

/* ---------------------------------- site config ------------------------------ */

export async function saveSiteConfig(input: unknown): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    const data = siteConfigSchema.parse(input);
    await db
      .insert(siteConfig)
      .values({ id: 1, ...data, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteConfig.id,
        set: { ...data, updatedAt: new Date() },
      });
    await audit(admin.email, "siteConfig.update", "1", data);
    updateTag(CACHE_TAGS.siteConfig);
    return { ok: true };
  } catch (err) {
    return safeError(err);
  }
}

export async function getSiteConfigAdmin(): Promise<SiteConfigInput | null> {
  await requireAdmin();
  const rows = await db.select().from(siteConfig).where(eq(siteConfig.id, 1)).limit(1);
  const r = rows[0];
  if (!r) return null;
  return {
    title: r.title,
    description: r.description,
    ogImage: r.ogImage ?? "",
    twitterHandle: r.twitterHandle ?? "",
    authorName: r.authorName,
    authorEmail: r.authorEmail,
    avatarUrl: r.avatarUrl ?? "",
    heroTitle: r.heroTitle ?? "",
    heroDescription: r.heroDescription ?? "",
    locationCity: r.locationCity ?? "",
    locationRegion: r.locationRegion ?? "",
    locationCountry: r.locationCountry ?? "",
    resumeUrl: r.resumeUrl ?? "",
    phone: r.phone ?? "",
  };
}

/* ---------------------------------- social links ------------------------------ */

export async function listSocialLinksAdmin(): Promise<(SocialLinkInput & { id: string })[]> {
  await requireAdmin();
  const rows = await db.select().from(socialLinks).orderBy(asc(socialLinks.sortOrder));
  return rows.map((r) => ({
    id: r.id,
    platform: r.platform,
    label: r.label,
    url: r.url,
    icon: r.icon ?? "",
    isPrimary: r.isPrimary,
    sortOrder: r.sortOrder,
    isVisible: r.isVisible,
  }));
}

export async function saveSocialLink(
  id: string | null,
  input: unknown,
): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    const data = socialLinkSchema.parse(input);
    if (id) {
      await db.update(socialLinks).set(data).where(eq(socialLinks.id, id));
    } else {
      const [row] = await db.insert(socialLinks).values(data).returning({ id: socialLinks.id });
      id = row.id;
    }
    await audit(admin.email, "socialLink.save", id, data);
    updateTag(CACHE_TAGS.socialLinks);
    return { ok: true, id };
  } catch (err) {
    return safeError(err);
  }
}

export async function deleteSocialLink(id: string): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    await db.delete(socialLinks).where(eq(socialLinks.id, id));
    await audit(admin.email, "socialLink.delete", id);
    updateTag(CACHE_TAGS.socialLinks);
    return { ok: true };
  } catch (err) {
    return safeError(err);
  }
}

/* ------------------------------------- skills -------------------------------- */

export async function listSkillsAdmin(): Promise<(SkillInput & { id: string })[]> {
  await requireAdmin();
  const rows = await db.select().from(skills).orderBy(asc(skills.sortOrder));
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    iconUrl: r.iconUrl,
    category: r.category ?? "",
    sortOrder: r.sortOrder,
    isVisible: r.isVisible,
  }));
}

export async function saveSkill(
  id: string | null,
  input: unknown,
): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    const data = skillSchema.parse(input);
    if (id) {
      await db.update(skills).set(data).where(eq(skills.id, id));
    } else {
      const [row] = await db.insert(skills).values(data).returning({ id: skills.id });
      id = row.id;
    }
    await audit(admin.email, "skill.save", id, data);
    updateTag(CACHE_TAGS.skills);
    return { ok: true, id };
  } catch (err) {
    return safeError(err);
  }
}

export async function deleteSkill(id: string): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    await db.delete(skills).where(eq(skills.id, id));
    await audit(admin.email, "skill.delete", id);
    updateTag(CACHE_TAGS.skills);
    return { ok: true };
  } catch (err) {
    return safeError(err);
  }
}

/* ------------------------------------ projects ------------------------------- */

export async function listProjectsAdmin(): Promise<(ProjectInput & { id: string })[]> {
  await requireAdmin();
  const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description ?? "",
    language: r.language ?? "",
    demoUrl: r.demoUrl ?? "",
    codeUrl: r.codeUrl ?? "",
    imageUrl: r.imageUrl ?? "",
    isFeatured: r.isFeatured,
    sortOrder: r.sortOrder,
    isVisible: r.isVisible,
  }));
}

export async function saveProject(
  id: string | null,
  input: unknown,
): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    const data = projectSchema.parse(input);
    if (id) {
      await db.update(projects).set(data).where(eq(projects.id, id));
    } else {
      const [row] = await db.insert(projects).values(data).returning({ id: projects.id });
      id = row.id;
    }
    await audit(admin.email, "project.save", id, data);
    updateTag(CACHE_TAGS.projects);
    return { ok: true, id };
  } catch (err) {
    return safeError(err);
  }
}

export async function deleteProject(id: string): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    await db.delete(projects).where(eq(projects.id, id));
    await audit(admin.email, "project.delete", id);
    updateTag(CACHE_TAGS.projects);
    return { ok: true };
  } catch (err) {
    return safeError(err);
  }
}

/* ---------------------------------- timeline --------------------------------- */

export async function listTimelineAdmin(): Promise<(TimelineItemInput & { id: string })[]> {
  await requireAdmin();
  const rows = await db.select().from(timelineItems).orderBy(asc(timelineItems.sortOrder));
  return rows.map((r) => ({
    id: r.id,
    type: r.type,
    title: r.title,
    organization: r.organization,
    period: r.period,
    description: r.description,
    tags: r.tags ?? [],
    sortOrder: r.sortOrder,
    isVisible: r.isVisible,
  }));
}

export async function saveTimelineItem(
  id: string | null,
  input: unknown,
): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    const data = timelineItemSchema.parse(input);
    if (id) {
      await db.update(timelineItems).set(data).where(eq(timelineItems.id, id));
    } else {
      const [row] = await db.insert(timelineItems).values(data).returning({ id: timelineItems.id });
      id = row.id;
    }
    await audit(admin.email, "timeline.save", id, data);
    updateTag(CACHE_TAGS.timeline);
    return { ok: true, id };
  } catch (err) {
    return safeError(err);
  }
}

export async function deleteTimelineItem(id: string): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    await db.delete(timelineItems).where(eq(timelineItems.id, id));
    await audit(admin.email, "timeline.delete", id);
    updateTag(CACHE_TAGS.timeline);
    return { ok: true };
  } catch (err) {
    return safeError(err);
  }
}

/* ------------------------------------- blogs --------------------------------- */

export async function listBlogsAdmin(): Promise<(BlogInput & { id: string })[]> {
  await requireAdmin();
  const rows = await db.select().from(blogs).orderBy(asc(blogs.date));
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    description: r.description,
    content: r.content,
    date: r.date.toISOString(),
    mediumUrl: r.mediumUrl ?? "",
    imageUrl: r.imageUrl ?? "",
    isPublished: r.isPublished,
  }));
}

export async function saveBlog(
  id: string | null,
  input: unknown,
): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    const data = blogSchema.parse(input);
    const values = {
      ...data,
      date: new Date(data.date),
    };
    if (id) {
      await db.update(blogs).set(values).where(eq(blogs.id, id));
    } else {
      try {
        const [row] = await db.insert(blogs).values(values).returning({ id: blogs.id });
        id = row.id;
      } catch {
        return { ok: false, error: "Slug already exists." };
      }
    }
    await audit(admin.email, "blog.save", id, { slug: data.slug, title: data.title });
    updateTag(CACHE_TAGS.blogs);
    return { ok: true, id };
  } catch (err) {
    return safeError(err);
  }
}

export async function deleteBlog(id: string): Promise<MutationResult> {
  try {
    const admin = await requireAdmin();
    await db.delete(blogs).where(eq(blogs.id, id));
    await audit(admin.email, "blog.delete", id);
    updateTag(CACHE_TAGS.blogs);
    return { ok: true };
  } catch (err) {
    return safeError(err);
  }
}
