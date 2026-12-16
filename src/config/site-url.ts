// Set NEXT_PUBLIC_SITE_URL to your real domain (e.g. https://mycolors.app) when deploying.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
