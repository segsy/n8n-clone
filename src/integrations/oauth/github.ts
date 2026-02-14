// src/integrations/oauth/github.ts
// Minimal server-side OAuth helpers (token exchange + profile)

// src/integrations/oauth/github.ts
export const githubOAuth = {
  provider: "github" as const,
  label: "Continue with GitHub",
};


export type GithubOAuthExchangeArgs = {
  clientId: string;
  clientSecret: string;
  code: string;
  redirectUri?: string;
};

export async function exchangeGithubCode(args: GithubOAuthExchangeArgs) {
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: args.clientId,
      client_secret: args.clientSecret,
      code: args.code,
      ...(args.redirectUri ? { redirect_uri: args.redirectUri } : {}),
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GitHub token exchange failed (${res.status}): ${text}`);
  }

  const json = (await res.json()) as {
    access_token?: string;
    scope?: string;
    token_type?: string;
    error?: string;
    error_description?: string;
  };

  if (!json.access_token) {
    throw new Error(json.error_description || "No access_token returned by GitHub");
  }

  return json;
}

export async function getGithubProfile(accessToken: string) {
  const res = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "User-Agent": "flowwhip",
      Accept: "application/vnd.github+json",
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GitHub profile fetch failed (${res.status}): ${text}`);
  }

  return res.json();
}
