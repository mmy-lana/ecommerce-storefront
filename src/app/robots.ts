import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// SEO-003: robots.txt with sitemap discovery; transactional demo pages are
// kept out of the index while all catalog content remains crawlable.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/checkout"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
