import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOCK_PRODUCTS, CURRENCY_CODE, STORE_NAME } from "@/lib/constants";
import { absoluteUrl } from "@/lib/seo";
import { ProductDetailClient } from "@/components/features/products/product-detail-client";

type Props = {
  params: Promise<{ id: string }>;
};

function findProduct(id: string) {
  return MOCK_PRODUCTS.find((p) => p.id === id || p.slug === id);
}

// SEO-001: product-specific title/description, Open Graph, and canonical URL.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = findProduct(id);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/products/${product.id}`;
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "website",
      url: canonicalPath,
      siteName: STORE_NAME,
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0], alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

// SEO-003: Product structured data, kept consistent with the visible content.
function productJsonLd(product: NonNullable<ReturnType<typeof findProduct>>) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    sku: product.id,
    url: absoluteUrl(`/products/${product.id}`),
    brand: { "@type": "Brand", name: STORE_NAME },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.id}`),
      priceCurrency: CURRENCY_CODE,
      price: product.price,
      availability: product.variants.some((v) => v.inStock)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = findProduct(id);

  // SEO-002: unknown ids must return a real HTTP 404, not a soft-404 page.
  if (!product) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
