import { auth } from "@/src/auth/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body?.email ?? "");
  const type = (body?.type ?? "sign-in") as "sign-in" | "email-verification" | "forget-password";

  if (!email) return Response.json({ message: "Email is required" }, { status: 400 });

  // call Better Auth API server-side
  // method name differs by version; safest is plugin invoke if available:
  const result = await (auth as any).api.emailOTP.sendVerificationOTP({ email, type });

  if (result?.error) {
    return Response.json({ message: result.error.message ?? "Failed" }, { status: 400 });
  }

  return Response.json({ ok: true });
}
