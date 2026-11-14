/**
 * middleware.js  (project root — Next.js Edge Middleware)
 *
 * Protects every /admin/* route EXCEPT /admin/login.
 * Reads the zaroon-admin-token cookie, verifies the JWT with jose,
 * and redirects to /admin/login on failure.
 *
 * Uses only jose (Edge-compatible) — no Mongoose, no bcrypt.
 */
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "zaroon-admin-token";

function getSecret() {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error("JWT_SECRET is not configured.");
  return new TextEncoder().encode(s);
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Allow /admin/login through without a token
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Also allow the login API route through (handled by its own route handler)
  if (pathname.startsWith("/api/admin/login")) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    await jwtVerify(token, getSecret());
    return NextResponse.next();
  } catch {
    // Token invalid or expired — redirect to login
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    const response = NextResponse.redirect(loginUrl);
    // Clear the stale cookie
    response.cookies.set(COOKIE_NAME, "", { maxAge: 0, path: "/" });
    return response;
  }
}

export const config = {
  /*
   * Match all /admin/* routes.
   * Excludes Next.js internals (_next/static, _next/image) and public files
   * automatically — the matcher below is the conventional pattern.
   */
  matcher: ["/admin/:path*"],
};

