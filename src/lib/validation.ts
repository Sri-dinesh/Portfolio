import { z } from "zod";

const httpsUrl = z
  .string()
  .trim()
  .url("Must be a valid URL")
  .refine((url) => url.startsWith("https://") || url === "", {
    message: "URL must use https://",
  })
  .optional()
  .or(z.literal(""));

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().or(z.literal(""));

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email"),
  password: z.string().min(1, "Password is required").max(200),
});

export const setupSchema = z.object({
  setupKey: z.string().min(1, "Setup key is required"),
  email: z.string().trim().toLowerCase().email("Invalid email"),
  password: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .max(200)
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[a-z]/, "Must contain a lowercase letter")
    .regex(/[0-9]/, "Must contain a digit")
    .regex(/[^A-Za-z0-9]/, "Must contain a special character"),
});

export const siteConfigSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(500),
  ogImage: optionalText(500),
  twitterHandle: optionalText(100),
  authorName: z.string().trim().min(1).max(120),
  authorEmail: z.string().trim().email(),
  avatarUrl: httpsUrl,
  heroTitle: optionalText(200),
  heroDescription: optionalText(1000),
  locationCity: optionalText(100),
  locationRegion: optionalText(100),
  locationCountry: optionalText(100),
  resumeUrl: httpsUrl,
  phone: optionalText(30),
});

export const socialLinkSchema = z.object({
  platform: z.string().trim().min(1).max(50),
  label: z.string().trim().min(1).max(80),
  url: z
    .string()
    .trim()
    .min(1)
    .refine(
      (u) => u.startsWith("https://") || u.startsWith("mailto:") || u.startsWith("tel:"),
      { message: "Must be an https, mailto, or tel link" },
    )
    .max(500),
  icon: optionalText(50),
  isPrimary: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1).max(80),
  iconUrl: z
    .string()
    .trim()
    .url("Must be a valid URL")
    .refine((u) => u.startsWith("https://"), {
      message: "Icon URL must use https://",
    }),
  category: optionalText(80),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const projectSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: optionalText(2000),
  language: optionalText(300),
  demoUrl: httpsUrl,
  codeUrl: httpsUrl,
  imageUrl: httpsUrl,
  isFeatured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const timelineItemSchema = z.object({
  type: z.enum(["education", "experience"]),
  title: z.string().trim().min(1).max(200),
  organization: z.string().trim().min(1).max(200),
  period: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(3000),
  tags: z.array(z.string().trim().max(50)).max(20).default([]),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
});

export const blogSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be kebab-case")
    .min(1)
    .max(150),
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(500),
  content: z.string().trim().min(1).max(100_000),
  date: z.string().datetime().or(z.string().min(4)),
  mediumUrl: httpsUrl,
  imageUrl: httpsUrl,
  isPublished: z.boolean().default(false),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SetupInput = z.infer<typeof setupSchema>;
export type SiteConfigInput = z.infer<typeof siteConfigSchema>;
export type SocialLinkInput = z.infer<typeof socialLinkSchema>;
export type SkillInput = z.infer<typeof skillSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type TimelineItemInput = z.infer<typeof timelineItemSchema>;
export type BlogInput = z.infer<typeof blogSchema>;
