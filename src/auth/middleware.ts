// src/auth/middleware.ts
// Shared route protection + session helpers (safe across runtimes)

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "@/src/auth/auth";

type GateOptions = {
  loginPath?: string;
  publicPaths?: string[];
  protectedPrefixes?: string[];
  protectAll?: boolean;
  redirectParam?: string; // callback param key
};

const defaults: Required<GateOptions> = {
  loginPath: "/login",
  publicPaths: ["/", "/pricing", "/templates", "/features"],
  protectedPrefixes: ["/dashboard"],
  protectAll: false,
  redirectParam: "callbackUrl",
};

function isPublicPath(pathname: string, publicPaths: string[]) {
  return publicPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function isProtected(pathname: string, prefixes: string[]) {
  return prefixes.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function isBypass(pathname: string) {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/robots.txt") ||
    pathname.startsWith("/sitemap") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/fonts")
  );
}

/**
 * Use from Next.js proxy/middleware entrypoint.
 */
export async function gate(req: NextRequest, opts?: GateOptions) {
  const o = { ...defaults, ...(opts ?? {}) };
  const { pathname, search } = req.nextUrl;

  if (isBypass(pathname)) return NextResponse.next();
  if (isPublicPath(pathname, o.publicPaths)) return NextResponse.next();

  const shouldProtect = o.protectAll || isProtected(pathname, o.protectedPrefixes);
  if (!shouldProtect) return NextResponse.next();

  const session = await auth.api.getSession({
    headers: Object.fromEntries(req.headers.entries()),
  });

  if (session?.user?.id) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = o.loginPath;
  url.searchParams.set(o.redirectParam, pathname + (search ? search : ""));
  return NextResponse.redirect(url);
}

/**
 * Server-side session helper for Route Handlers / Server Actions / Server Components.
 * Pass in a Request or headers map (avoids next/headers import here).
 */
export async function getServerSessionFromHeaders(
  headers: Headers | Record<string, string>
) {
  const h = headers instanceof Headers ? Object.fromEntries(headers.entries()) : headers;
  return auth.api.getSession({ headers: h });
}

export async function requireApiUser(req: Request) {
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session?.user) {
    return {
      session: null,
      user: null,
      response: new Response("Unauthorized", { status: 401 }),
    };
  }
  return { session, user: session.user, response: null };
}
