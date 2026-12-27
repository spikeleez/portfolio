export const adminConfig = {
  owner: import.meta.env.VITE_CONTENT_OWNER || "spikeleez",
  repo: import.meta.env.VITE_CONTENT_REPO || "portfolio",
  branch: import.meta.env.VITE_CONTENT_BRANCH || "master",
  apiRoot: import.meta.env.VITE_GITHUB_API || "https://api.github.com",
} as const;

const TOKEN_LIFETIME_DAYS = 366;

export function buildTokenCreationUrl(): string {
  const params = new URLSearchParams({
    name: "Portfolio editor",
    description: `Edits the projects shown on ${adminConfig.owner}/${adminConfig.repo}`,
    target_name: adminConfig.owner,
    expires_in: String(TOKEN_LIFETIME_DAYS),
    contents: "write",
  });
  return `https://github.com/settings/personal-access-tokens/new?${params}`;
}
