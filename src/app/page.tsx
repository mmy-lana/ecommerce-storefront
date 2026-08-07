import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MOCK_PRODUCTS, STORE_NAME } from "@/lib/constants";
import { ProductGrid } from "@/components/features/products/product-grid";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.filter((p) => p.featured);

  return (
    <div className="space-y-24 pb-20">
      {/* Editorial Hero Banner */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-zinc-900">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=80"
          alt="Editorial Fashion Campaign"
          fill
          priority
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 pb-16 w-full space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-zinc-300">
              AUTUMN / WINTER 2026
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white uppercase max-w-3xl leading-none">
              PURE FORM & STRUCTURE
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl leading-relaxed">
              Explore essential silhouettes designed with architectural precision and Italian craftsmanship.
            </p>
            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center justify-center font-medium text-xs uppercase tracking-widest transition-all duration-200 border border-white text-white hover:bg-white hover:text-black h-14 px-8"
              >
                DISCOVER COLLECTION
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Collection */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div>
            <span className="text-[10px] font-semibold tracking-widest uppercase text-zinc-400">
              CURATED SELECTION
            </span>
            <h2 className="text-lg font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              ESSENTIAL PIECES
            </h2>
          </div>
          <Link
            href="/products"
            className="flex items-center text-xs uppercase tracking-widest text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors gap-1"
          >
            <span>VIEW ALL</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <ProductGrid products={featuredProducts} />
      </section>

      {/* Brand Value Statement */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 py-20 border-y border-zinc-100 dark:border-zinc-800">
        <div className="mx-auto max-w-4xl px-6 text-center space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-400">
            THE PHILOSOPHY
          </h3>
          <p className="text-xl sm:text-2xl font-light tracking-wide text-zinc-900 dark:text-zinc-100 leading-relaxed">
            &quot;{STORE_NAME} is founded on the elimination of excess. We create timeless, sculptural clothing using sustainable natural fabrics.&quot;
          </p>
        </div>
      </section>
    </div>
  );
}