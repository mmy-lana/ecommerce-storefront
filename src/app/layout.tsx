import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/features/cart/cart-drawer";
import { STORE_NAME, STORE_SLOGAN } from "@/lib/constants";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const DEFAULT_TITLE = `${STORE_NAME} | Minimalist Fashion Storefront`;
const OG_IMAGE = {
  url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=630&fit=crop",
  width: 1200,
  height: 630,
  alt: `${STORE_NAME} — minimalist fashion storefront`,
};

// SEO-001: route-specific metadata (see generateMetadata on product pages),
// canonical base, and Open Graph / Twitter defaults for social sharing.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${STORE_NAME}`,
  },
  description: STORE_SLOGAN,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: STORE_NAME,
    locale: "en_US",
    title: DEFAULT_TITLE,
    description: STORE_SLOGAN,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: STORE_SLOGAN,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

// SEO-003: Organization + WebSite structured data for the store entity.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: STORE_NAME,
      url: absoluteUrl("/"),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: absoluteUrl("/"),
      name: STORE_NAME,
      description: STORE_SLOGAN,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.variable} font-sans flex min-h-full flex-col`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <CartDrawer />
        <Footer />
      </body>
    </html>
  );
}