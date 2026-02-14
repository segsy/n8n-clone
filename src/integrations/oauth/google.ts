// src/integrations/oauth/google.ts
// Minimal server-side OAuth helpers (token exchange + profile)

// src/integrations/oauth/google.ts
export const googleOAuth = {
  provider: "google" as const,
  label: "Continue with Google",
};
export type GoogleOAuthExchangeArgs = {
  clientId: string;
  clientSecret: string;
  code: string;
  redirectUri: string;
};

export async function exchangeGoogleCode(args: GoogleOAuthExchangeArgs) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: args.clientId,
      client_secret: args.clientSecret,
      code: args.code,
      redirect_uri: args.redirectUri,
      grant_type: "authorization_code",
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Google token exchange failed (${res.status}): ${text}`);
  }

  return res.json() as Promise<{
    access_token: string;
    refresh_token?: string;
    expires_in: number;
    token_type: string;
    scope?: string;
    id_token?: string;
  }>;
}

export async function getGoogleProfile(accessToken: string) {
  const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Google profile fetch failed (${res.status}): ${text}`);
  }

  return res.json();
}
