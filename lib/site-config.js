/** Absolute site URL used for og:url / og:image / twitter:url. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://makerspacemasters.com"
).replace(/\/$/, "");
