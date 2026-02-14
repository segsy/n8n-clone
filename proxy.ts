// proxy.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "@/src/auth/auth";

const PUBLIC = ["/api/auth", "/api/webhooks"];

function isPublic(pathname: string) {
  return PUBLIC.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function isProtected(pathname: string) {
  return (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/api/workflows") ||
    pathname.startsWith("/api/runs") ||
    pathname.startsWith("/api/executions") ||
    pathname.startsWith("/api/integrations")
  );
}

// ✅ Next.js 16 expects "proxy" (or default export)
export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  if (isPublic(pathname)) return NextResponse.next();
  if (!isProtected(pathname)) return NextResponse.next();

  const session = await auth.api.getSession({
    headers: Object.fromEntries(req.headers.entries()),
  });

  if (session?.user?.id) return NextResponse.next();

  // API => JSON 401
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  // Pages => redirect to login
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("callbackUrl", pathname + (search ? search : ""));
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/workflows/:path*",
    "/api/runs/:path*",
    "/api/executions/:path*",
    "/api/integrations/:path*",
    "/api/auth/:path*", // runs + immediately allowed
    "/api/webhooks/:path*", // runs + immediately allowed
  ],
};
