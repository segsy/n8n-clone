// components/auth/oauth-buttons.tsx
"use client";

import { authClient } from "@/src/auth/auth-client";
import { googleOAuth } from "@/src/integrations/oauth/google";
import { githubOAuth } from "@/src/integrations/oauth/github";
import { motion } from "framer-motion";
import { Github } from "lucide-react";

function cn(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

async function signInSocial(provider: "google" | "github") {
  await authClient.signIn.social({
    provider,
    callbackURL: "/dashboard",
    errorCallbackURL: "/login",
  });
}

export function OAuthButtons() {
  return (
    <div className="grid gap-2">
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => signInSocial(googleOAuth.provider)}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/85",
          "hover:bg-white/[0.06] transition",
          "shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
        )}
      >
        <span className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(420px_circle_at_50%_30%,rgba(99,102,241,0.22),transparent_60%)]" />
        <span className="relative flex items-center justify-center gap-2">
          <span className="h-4 w-4 rounded-sm bg-white/80" />
          {googleOAuth.label}
        </span>
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => signInSocial(githubOAuth.provider)}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/85",
          "hover:bg-white/[0.06] transition",
          "shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
        )}
      >
        <span className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(420px_circle_at_50%_30%,rgba(99,102,241,0.22),transparent_60%)]" />
        <span className="relative flex items-center justify-center gap-2">
          <Github className="h-4 w-4" />
          {githubOAuth.label}
        </span>
      </motion.button>
    </div>
  );
}
