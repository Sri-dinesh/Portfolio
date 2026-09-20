import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
  index,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/* ---------------------------------- admin ---------------------------------- */

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  failedAttempts: integer("failed_attempts").notNull().default(0),
  lockedUntil: timestamp("locked_until", { withTimezone: true }),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/* -------------------------------- site config ------------------------------- */

export const siteConfig = pgTable("site_config", {
  id: integer("id").primaryKey(), // always 1 (single row)
  title: text("title").notNull(),
  description: text("description").notNull(),
  ogImage: text("og_image"),
  twitterHandle: text("twitter_handle"),
  authorName: text("author_name").notNull(),
  authorEmail: text("author_email").notNull(),
  avatarUrl: text("avatar_url"),
  heroTitle: text("hero_title"),
  heroDescription: text("hero_description"),
  locationCity: text("location_city"),
  locationRegion: text("location_region"),
  locationCountry: text("location_country"),
  resumeUrl: text("resume_url"),
  phone: text("phone"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/* -------------------------------- social links ------------------------------ */

export const socialLinks = pgTable(
  "social_links",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    platform: text("platform").notNull(),
    label: text("label").notNull(),
    url: text("url").notNull(),
    icon: text("icon"), // lucide icon name hint e.g. "github" | "mail" | null
    isPrimary: boolean("is_primary").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
  },
  (t) => [index("social_links_sort_idx").on(t.sortOrder)],
);

/* ----------------------------------- skills --------------------------------- */

export const skills = pgTable(
  "skills",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    iconUrl: text("icon_url").notNull(),
    category: text("category"),
    sortOrder: integer("sort_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
  },
  (t) => [index("skills_sort_idx").on(t.sortOrder)],
);

/* ---------------------------------- projects -------------------------------- */

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    description: text("description"),
    language: text("language"),
    demoUrl: text("demo_url"),
    codeUrl: text("code_url"),
    imageUrl: text("image_url"),
    isFeatured: boolean("is_featured").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
  },
  (t) => [index("projects_sort_idx").on(t.sortOrder)],
);

/* ------------------------------- timeline items ------------------------------ */

export const timelineItems = pgTable(
  "timeline_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: text("type", { enum: ["education", "experience"] }).notNull(),
    title: text("title").notNull(),
    organization: text("organization").notNull(),
    period: text("period").notNull(),
    description: text("description").notNull(),
    tags: jsonb("tags").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    sortOrder: integer("sort_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
  },
  (t) => [index("timeline_sort_idx").on(t.sortOrder)],
);

/* ----------------------------------- blogs ---------------------------------- */

export const blogs = pgTable(
  "blogs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    content: text("content").notNull(),
    date: timestamp("date", { withTimezone: true }).notNull(),
    mediumUrl: text("medium_url"),
    imageUrl: text("image_url"),
    isPublished: boolean("is_published").notNull().default(false),
  },
  (t) => [index("blogs_date_idx").on(t.date)],
);

/* --------------------------------- audit logs -------------------------------- */

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    actorEmail: text("actor_email"),
    action: text("action").notNull(),
    entityId: text("entity_id"),
    changes: jsonb("changes"),
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("audit_created_idx").on(t.createdAt)],
);
