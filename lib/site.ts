/**
 * Canonical site URL. Production is https://gslawfirm.in; the old host
 * sunitha.sindhole.com 308-redirects here. See docs/DOMAIN_MIGRATION.md.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://gslawfirm.in";
