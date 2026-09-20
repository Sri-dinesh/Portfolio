import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getIronSession, IronSession, SessionOptions } from "iron-session";

export interface AdminSession {
  adminId?: string;
  email?: string;
  loggedInAt?: number;
}

export const SESSION_COOKIE_NAME = "pf_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function getSessionOptions(): SessionOptions {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET must be set and at least 32 characters long",
    );
  }
  return {
    cookieName: SESSION_COOKIE_NAME,
    password: secret,
    ttl: SESSION_TTL_SECONDS,
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    },
  };
}

export async function getAdminSession(): Promise<IronSession<AdminSession>> {
  const cookieStore = await cookies();
  return getIronSession<AdminSession>(cookieStore, getSessionOptions());
}

/**
 * Guard for admin pages and server actions.
 * Throws/redirects if no valid session. Use at the top of EVERY admin action.
 */
export async function requireAdmin(): Promise<AdminSession & { email: string }> {
  const session = await getAdminSession();
  if (!session.adminId || !session.email) {
    // For actions this surfaces as an error; for pages redirect happens first
    // in middleware/layout, this is defense in depth.
    redirect("/admin/login");
  }
  return { adminId: session.adminId, email: session.email };
}

/** Non-redirecting check for use inside server actions. */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getAdminSession();
  return Boolean(session.adminId && session.email);
}
