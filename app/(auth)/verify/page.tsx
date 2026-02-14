"use client";

import Link from "next/link";
import AuthCard from "../_components/auth-card";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/src/auth/client";

type Mode = "sign-in" | "email-verification";

export default function VerifyPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const email = useMemo(() => (sp.get("email") ?? "").trim().toLowerCase(), [sp]);
  const mode = useMemo<Mode>(() => {
    const m = sp.get("mode");
    return (m === "sign-in" || m === "email-verification" ? m : "email-verification") as Mode;
  }, [sp]);

  const callbackURL = useMemo(() => sp.get("callbackUrl") ?? "/dashboard", [sp]);

  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const resend = async () => {
    setError(null);
    if (!email) return setError("Missing email. Please go back and try again.");

    setBusy(true);
    try {
      const res = await authClient.emailOtp.sendVerificationOtp({
        email,
        type: mode === "sign-in" ? "sign-in" : "email-verification",
      });

      if (res?.error) {
        setError(res.error.message ?? "Failed to resend code.");
        return;
      }
    } catch (err: any) {
      setError(err?.message ?? "Failed to resend code.");
    } finally {
      setBusy(false);
    }
  };

  const confirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email) return setError("Missing email. Please go back and try again.");
    if (otp.trim().length < 4) return setError("Enter the code you received.");

    setBusy(true);
    try {
      if (mode === "sign-in") {
        const res = await authClient.signIn.emailOtp({
          email,
          otp: otp.trim(),
          callbackURL,
        } as any);

        if (res?.error) {
          setError(res.error.message ?? "Invalid code.");
          return;
        }

        router.push(callbackURL);
        router.refresh();
        return;
      }

      // ✅ email verification mode
      const res = await authClient.emailOtp.verifyEmail({
        email,
        otp: otp.trim(),
      });

      if (res?.error) {
        setError(res.error.message ?? "Verification failed.");
        return;
      }

      router.push(callbackURL);
      router.refresh();
    } catch (err: any) {
      setError(err?.message ?? "Verification failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthCard
      title={mode === "sign-in" ? "Enter sign-in code" : "Verify your email"}
      subtitle={
        email
          ? `We sent a code to ${email}`
          : "Enter the 6-digit code we sent to your inbox."
      }
    >
      <form className="space-y-4" onSubmit={confirm}>
        <input
          className="w-full rounded-2xl border border-white/10 bg-black/30 px-3 py-3 text-center text-lg tracking-[0.35em] text-white/90
          placeholder:text-white/35 outline-none focus:ring-2 focus:ring-indigo-500/30"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\s/g, ""))}
          placeholder="123456"
          maxLength={6}
          inputMode="numeric"
          autoComplete="one-time-code"
        />

        {error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-200">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={busy || otp.trim().length < 4}
          className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3 text-sm font-semibold
          shadow-[0_14px_40px_rgba(99,102,241,0.28)] hover:opacity-95 disabled:opacity-60"
        >
          {busy ? "Verifying…" : "Verify"}
        </button>

        <button
          type="button"
          onClick={resend}
          disabled={busy || !email}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80 hover:bg-white/[0.06] disabled:opacity-50"
        >
          {busy ? "Sending…" : "Resend code"}
        </button>

        <p className="pt-2 text-center text-sm text-white/55">
          <Link href="/login" className="text-white/80 hover:text-white">
            Back to login
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
