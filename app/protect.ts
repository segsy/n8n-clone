// app/protect.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "@/src/auth/auth";

export type GateOptions = {
  loginPath?: string;
  publicPaths?: string[];
  protectedPrefixes?: string[];
  protectAll?: boolean;
  redirectParam?: string; // callback URL key
};

const defaultOpts: Required<GateOptions> = {
  loginPath: "/login",
  publicPaths: ["/", "/pricing", "/templates", "/features"],
  protectedPrefixes: ["/dashboard"],
  protectAll: false,
  redirectParam: "callbackUrl",
};

function isPublicPath(pathname: string, publicPaths: string[]) {
  return publicPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function isMatchPrefix(pathname: string, prefixes: string[]) {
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
 * gate() — used by proxy.ts (Next 16+)
 * - Protects /dashboard by default
 * - Redirects to /login if not authenticated
 */
export async function gate(req: NextRequest, opts?: GateOptions) {
  const o = { ...defaultOpts, ...(opts ?? {}) };
  const { pathname, search } = req.nextUrl;

  if (isBypass(pathname)) return NextResponse.next();

  // Allow explicit public paths
  if (isPublicPath(pathname, o.publicPaths)) return NextResponse.next();

  const shouldProtect = o.protectAll || isMatchPrefix(pathname, o.protectedPrefixes);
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
 * protectApi() — convenience guard for route handlers
 */
export async function protectApi(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: Object.fromEntries(req.headers.entries()),
  });

  if (session?.user?.id) {
    return { session, user: session.user, response: null as Response | null };
  }

  return {
    session: null,
    user: null,
    response: NextResponse.json({ error: "unauthorized" }, { status: 401 }),
  };
}
