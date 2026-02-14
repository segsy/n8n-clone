// src/auth/auth.ts
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { emailOTP } from "better-auth/plugins";
import { Resend } from "resend";

import { db } from "@/src/db";
import {
  users,
  authSessions,
  authAccounts,
  authVerificationTokens,
  authPasswords,
} from "@/src/db/schema";

const isProd = process.env.NODE_ENV === "production";
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

function env(name: string) {
  return process.env[name]?.trim();
}

function must(name: string) {
  const v = env(name);
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

export const auth = betterAuth({
  // Keep your explicit baseURL (useful for callbacks + emails)
  baseURL: env("AUTH_BASE_URL") || "http://localhost:3000",

  // Keep cookies hardening
  cookies: {
    secure: isProd,
    sameSite: "lax",
  },

  // ✅ Drizzle adapter (your existing DB mapping)
  adapter: drizzleAdapter(db, {
    users,
    sessions: authSessions,
    accounts: authAccounts,
    verificationTokens: authVerificationTokens,
    // Some versions expose this mapping; keep as any to avoid type mismatch
    passwords: authPasswords as any,
  }),

  // ✅ Keep your basePath (matches your existing setup)
  endpoints: {
    basePath: "/api/auth",
  },

  // ✅ Email + password enabled
  emailAndPassword: {
    enabled: true,
    // With emailOTP override enabled below, verification becomes OTP-based.
    // If you want to hard-block session until verified, keep this true:
    requireEmailVerification: true,
  },

  // ✅ OAuth providers (newer Better Auth config style)
  // Note: this replaces the older `providers: [google(), github()]` array.
  socialProviders: {
    ...(env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET")
      ? {
          google: {
            clientId: must("GOOGLE_CLIENT_ID"),
            clientSecret: must("GOOGLE_CLIENT_SECRET"),
          },
        }
      : {}),
    ...(env("GITHUB_CLIENT_ID") && env("GITHUB_CLIENT_SECRET")
      ? {
          github: {
            clientId: must("GITHUB_CLIENT_ID"),
            clientSecret: must("GITHUB_CLIENT_SECRET"),
          },
        }
      : {}),
  },

  // ✅ Session config (keep yours)
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30d
    updateAge: 60 * 60 * 24, // rotate daily
  },

  // ✅ OTP plugin (email verification + sign-in OTP flows)
  plugins: [
    emailOTP({
      // Make “verify email” happen via OTP instead of a link
      overrideDefaultEmailVerification: true,

      async sendVerificationOTP({ email, otp, type }) {
        const subject =
          type === "sign-in"
            ? "Your Flowwhip sign-in code"
            : type === "email-verification"
            ? "Verify your Flowwhip email"
            : "Reset your Flowwhip password";

        const from = env("AUTH_FROM_EMAIL") || "Flowwhip <no-reply@flowwhip.com>";

        if (resend) {
          // Fire-and-forget (don’t block auth response longer than needed)
          void resend.emails.send({
            from,
            to: email,
            subject,
            html: `
              <div style="font-family: ui-sans-serif, system-ui; line-height:1.5">
                <h2 style="margin:0 0 12px">Your code</h2>
                <div style="font-size:28px; letter-spacing:6px; font-weight:700">${otp}</div>
                <p style="color:#666; margin-top:12px">
                  This code expires soon. If you didn't request it, you can ignore this email.
                </p>
              </div>
            `,
          });
          return;
        }

        // Dev fallback
        console.log(`[DEV OTP] ${type} for ${email}: ${otp}`);
      },
    }),
  ],

  callbacks: {
    // Keep your session shaping (adds user fields you expect in UI)
    async session({ session, user }) {
      return {
        ...session,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          avatarUrl: (user as any).avatarUrl ?? null,
        },
      };
    },
  },
});

// -------------------------
// Server helpers (unchanged)
// -------------------------
export async function getServerSession(req?: Request) {
  const headers = req ? Object.fromEntries(req.headers.entries()) : undefined;
  return auth.api.getSession({ headers });
}

export async function requireSession(req?: Request) {
  const session = await getServerSession(req);
  if (!session?.user?.id) {
    const err = new Error("UNAUTHORIZED");
    (err as any).code = "UNAUTHORIZED";
    throw err;
  }
  return session;
}
