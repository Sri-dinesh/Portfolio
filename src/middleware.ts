import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE_NAME = "pf_admin_session";

/**
 * Cheap gate: presence of the session cookie.
 * Full cryptographic verification happens server-side in layouts/actions
 * (this middleware must stay Edge-compatible, no argon/iron-session here).
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = Boolean(request.cookies.get(SESSION_COOKIE_NAME));

  if (pathname === "/admin/setup") {
    // Setup page handles its own logic (only works while DB has no admin).
    return NextResponse.next();
  }

  if (pathname === "/admin/login") {
    if (hasSessionCookie) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!hasSessionCookie) {
    const loginUrl = new URL("/admin/login", request.url);
    // Do not leak the attempted path; keep it simple and safe.
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
