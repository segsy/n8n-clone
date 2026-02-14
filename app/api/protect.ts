/**
 * protectApi() — for route handlers.
 * Use inside /app/api/route.ts as a convenience guard.
 */
// app/api/protect.ts

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "@/src/auth/auth";


export async function protectApi(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: Object.fromEntries(req.headers.entries()),
  });

  if (session?.user?.id) return { session, user: session.user, response: null };

  return {
    session: null,
    user: null,
    response: NextResponse.json({ error: "unauthorized" }, { status: 401 }),
  };
}
