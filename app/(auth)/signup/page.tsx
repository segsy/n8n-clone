"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AuthCard from "../_components/auth-card";
import { authClient } from "@/src/auth/client";
import { OAuthButtons } from "@/components/auth/oauth-buttons";

export default function SignupPage() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackURL = useMemo(() => params.get("callbackUrl") ?? "/dashboard", [params]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signUp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim()) return setError("Please enter your name.");
    if (!cleanEmail) return setError("Please enter your email.");
    if (!password || password.length < 8) return setError("Password must be at least 8 characters.");

    setLoading(true);
    try {
      // ✅ Better Auth email+password sign up
      const res = await authClient.signUp.email({
        email: cleanEmail,
        password,
        name: name.trim(),
        callbackURL,
      } as any);

      if (res?.error) {
        setError(res.error.message ?? "Sign up failed.");
        return;
      }

      // ✅ With emailOTP plugin, verification is OTP-based
      router.push(
        `/verify?email=${encodeURIComponent(cleanEmail)}&mode=email-verification&callbackUrl=${encodeURIComponent(
          callbackURL
        )}`
      );
      router.refresh();
    } catch (err: any) {
      setError(err?.message ?? "Sign up failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Create your account" subtitle="Start building automations in minutes.">
      <form className="space-y-4" onSubmit={signUp}>
        <Field
          label="Name"
          name="name"
          type="text"
          placeholder="Segun"
          value={name}
          onChange={setName}
          autoComplete="name"
        />

        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <Field
          label="Password"
          name="password"
          type="password"
          placeholder="min 8 chars"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
        />

        {error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-200">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3 text-sm font-semibold
          shadow-[0_14px_40px_rgba(99,102,241,0.28)] hover:opacity-95 disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>

        <p className="text-xs text-white/45">
          By continuing you agree to our{" "}
          <Link href="/terms" className="text-white/70 hover:text-white">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-white/70 hover:text-white">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="pt-2 text-center text-sm text-white/55">
          Already have an account?{" "}
          <Link href="/login" className="text-white/80 hover:text-white">
            Sign in
          </Link>
        </div>

        {/* OAuth */}
        <div className="my-4 h-px bg-white/10" />
        <OAuthButtons />
      </form>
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
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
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
