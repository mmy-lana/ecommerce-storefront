import type { MetadataRoute } from "next";
import { MOCK_PRODUCTS } from "@/lib/constants";
import { absoluteUrl } from "@/lib/seo";

// SEO-003: sitemap discovery path for the catalog routes and every product
// detail page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: absoluteUrl("/products"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...MOCK_PRODUCTS.map((product) => ({
      url: absoluteUrl(`/products/${product.id}`),
      lastModified: new Date(product.createdAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
