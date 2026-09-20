"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { timingSafeEqual } from "crypto";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { hashPassword, verifyPassword } from "@/lib/password";
import {
  getAdminSession,
  isAuthenticated,
} from "@/lib/auth";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";
import { writeAudit } from "@/lib/audit";
import { loginSchema, setupSchema } from "@/lib/validation";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

/** Constant-time string compare to prevent timing attacks on secret keys. */
function secureCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    // Still do a compare to equalize timing, then fail.
    timingSafeEqual(bufA, bufA);
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}
const GENERIC_LOGIN_ERROR = "Invalid email or password";

async function getClientIp(): Promise<string | null> {
  const h = await headers();
  const fwd = h.get("x-forwarded-for");
  return fwd ? fwd.split(",")[0].trim() : h.get("x-real-ip");
}

/* ------------------------------ one-time setup ------------------------------ */

export async function setupAdmin(input: unknown): Promise<ActionResult> {
  // Only allowed while no admin exists.
  const existing = await db.select({ id: adminUsers.id }).from(adminUsers).limit(1);
  if (existing.length > 0) {
    return { ok: false, error: "Setup already completed." };
  }

  const parsed = setupSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const expectedKey = process.env.ADMIN_SETUP_KEY;
  if (!expectedKey || !secureCompare(parsed.data.setupKey, expectedKey)) {
    return { ok: false, error: "Invalid setup key." };
  }

  const passwordHash = await hashPassword(parsed.data.password);
  await db.insert(adminUsers).values({
    email: parsed.data.email,
    passwordHash,
  });

  await writeAudit({
    actorEmail: parsed.data.email,
    action: "admin.setup",
    ip: await getClientIp(),
  });

  return { ok: true };
}

export async function isSetupAvailable(): Promise<boolean> {
  const rows = await db.select({ id: adminUsers.id }).from(adminUsers).limit(1);
  return rows.length === 0;
}

/* ----------------------------------- login ---------------------------------- */

export async function login(input: unknown): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: GENERIC_LOGIN_ERROR };
  }

  const ip = await getClientIp();
  const rateKey = `login:${ip ?? "unknown"}`;
  const { allowed } = checkRateLimit(rateKey);
  if (!allowed) {
    return {
      ok: false,
      error: "Too many attempts. Try again later.",
    };
  }

  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, parsed.data.email))
    .limit(1);
  const user = rows[0];

  const valid = await verifyPassword(
    parsed.data.password,
    user?.passwordHash ?? null,
  );

  if (!user || !valid) {
    if (user) {
      const failed = user.failedAttempts + 1;
      // Lock account for increasing durations after 5 failures.
      const lockMinutes = failed >= 5 ? Math.min(2 ** (failed - 5) * 15, 1440) : 0;
      await db
        .update(adminUsers)
        .set({
          failedAttempts: failed,
          lockedUntil: lockMinutes
            ? sql`now() + interval '1 minute' * ${lockMinutes}`
            : null,
        })
        .where(eq(adminUsers.id, user.id));
    }
    return { ok: false, error: GENERIC_LOGIN_ERROR };
  }

  if (user.lockedUntil && user.lockedUntil > new Date()) {
    return { ok: false, error: "Account temporarily locked. Try again later." };
  }

  // Success — reset counters, create session.
  await db
    .update(adminUsers)
    .set({ failedAttempts: 0, lockedUntil: null, lastLoginAt: new Date() })
    .where(eq(adminUsers.id, user.id));
  resetRateLimit(rateKey);

  const session = await getAdminSession();
  session.adminId = user.id;
  session.email = user.email;
  session.loggedInAt = Date.now();
  await session.save();

  await writeAudit({
    actorEmail: user.email,
    action: "admin.login",
    ip,
  });

  return { ok: true };
}

/* ---------------------------------- logout ---------------------------------- */

export async function logout(): Promise<void> {
  if (await isAuthenticated()) {
    const session = await getAdminSession();
    await writeAudit({
      actorEmail: session.email ?? "unknown",
      action: "admin.logout",
    });
    session.destroy();
  }
  redirect("/admin/login");
}
