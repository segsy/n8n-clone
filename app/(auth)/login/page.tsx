"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AuthCard from "../_components/auth-card";
import { authClient } from "@/src/auth/client";


export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackURL = useMemo(() => params.get("callbackUrl") ?? "/dashboard", [params]);

  const [step, setStep] = useState<"email" | "otp">("email");
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function sendOtp(e?: React.FormEvent) {
    e?.preventDefault();
    setError(null);

    const clean = email.trim().toLowerCase();
    if (!clean) return setError("Please enter your email.");

    setLoading(true);
    try {
      // ✅ Correct client call (typed once emailOTPClient() is installed)
      const res = await authClient.emailOtp.sendVerificationOtp({
        email: clean,
        type: "sign-in",
      });

      if (res?.error) {
        setError(res.error.message ?? "Failed to send code.");
        return;
      }

      setStep("otp");
    } catch (err: any) {
      setError(err?.message ?? "Failed to send code.");
    } finally {
      setLoading(false);
    }
  }

  async function signInWithOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const clean = email.trim().toLowerCase();
    if (!clean) return setError("Please enter your email.");
    if (!otp.trim()) return setError("Please enter the code.");

    setLoading(true);
    try {
      // ✅ OTP sign-in (client)
      const res = await authClient.signIn.emailOtp({
        email: clean,
        otp: otp.trim(),
        // some versions support this param; safe to pass
        callbackURL,
        // if your version supports it; harmless otherwise
        rememberMe: remember as any,
      } as any);

      if (res?.error) {
        setError(res.error.message ?? "Invalid code.");
        return;
      }

      router.push(callbackURL);
      router.refresh();
    } catch (err: any) {
      setError(err?.message ?? "Failed to sign in.");
    } finally {
      setLoading(false);
    }
  }

  async function signInGoogle() {
    setError(null);
    setLoading(true);
    try {
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });
      if (res?.error) setError(res.error.message ?? "Google sign-in failed.");
      // social sign-in redirects; no manual router push needed
    } catch (err: any) {
      setError(err?.message ?? "Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  }

  async function signInGithub() {
    setError(null);
    setLoading(true);
    try {
      const res = await authClient.signIn.social({
        provider: "github",
        callbackURL,
      });
      if (res?.error) setError(res.error.message ?? "GitHub sign-in failed.");
    } catch (err: any) {
      setError(err?.message ?? "GitHub sign-in failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Welcome back" subtitle="Sign in to continue to your workspace.">
      {/* EMAIL STEP */}
      {step === "email" ? (
        <form className="space-y-4" onSubmit={sendOtp}>
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(v) => setEmail(v)}
            autoComplete="email"
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-white/20 bg-white/10"
              />
              Remember me
            </label>

            <Link href="/verify" className="text-sm text-white/70 hover:text-white">
              Forgot password?
            </Link>
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3 text-sm font-semibold
            shadow-[0_14px_40px_rgba(99,102,241,0.28)] hover:opacity-95 disabled:opacity-60"
          >
            {loading ? "Sending code…" : "Send sign-in code"}
          </button>

          <div className="pt-2 text-center text-sm text-white/55">
            Don’t have an account?{" "}
            <Link href="/signup" className="text-white/80 hover:text-white">
              Sign up
            </Link>
          </div>
        </form>
      ) : (
        /* OTP STEP */
        <form className="space-y-4" onSubmit={signInWithOtp}>
          <div className="text-sm text-white/60">
            Enter the code sent to <span className="text-white/85">{email}</span>
          </div>

          <Field
            label="One-time code"
            name="otp"
            type="text"
            placeholder="123456"
            value={otp}
            onChange={(v) => setOtp(v.replace(/\s/g, ""))}
            inputMode="numeric"
          />

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setOtp("");
                setStep("email");
              }}
              className="text-sm text-white/65 hover:text-white"
            >
              Change email
            </button>

            <button
              type="button"
              onClick={() => sendOtp()}
              disabled={loading}
              className="text-sm text-white/65 hover:text-white disabled:opacity-60"
            >
              Resend code
            </button>
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3 text-sm font-semibold
            shadow-[0_14px_40px_rgba(99,102,241,0.28)] hover:opacity-95 disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      )}

      {/* OAuth */}
      <div className="mt-6 grid gap-2">
        <button
          type="button"
          onClick={signInGoogle}
          disabled={loading}
          className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/75 hover:bg-white/[0.08] disabled:opacity-60"
        >
          Continue with Google
        </button>
        <button
          type="button"
          onClick={signInGithub}
          disabled={loading}
          className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/75 hover:bg-white/[0.08] disabled:opacity-60"
        >
          Continue with GitHub
        </button>
      </div>
    </AuthCard>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  autoComplete,
  inputMode,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-white/70" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-black/30 px-3 py-3 text-sm text-white/85
        placeholder:text-white/35 outline-none focus:ring-2 focus:ring-indigo-500/30"
      />
    </div>
  );
}
