// SEO-001/SEO-003: single canonical deployment origin shared by metadata,
// robots, sitemap, and structured data so the URLs cannot drift apart.
export const SITE_URL = "https://ecommerce-storefront-five-zeta.vercel.app";

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}
