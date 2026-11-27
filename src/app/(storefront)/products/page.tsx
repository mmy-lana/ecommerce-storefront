"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { MOCK_PRODUCTS, CATEGORIES } from "@/lib/constants";
import { ProductGrid } from "@/components/features/products/product-grid";
import { CategoryId } from "@/types/product";

type SortOption = "featured" | "price-low" | "price-high";

function CatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCategory = (searchParams.get("category") as CategoryId) || "all";
  const [sortBy, setSortBy] = React.useState<SortOption>("featured");

  const handleCategoryChange = (slug: string) => {
    if (slug === "all") {
      router.push("/products");
    } else {
      router.push(`/products?category=${slug}`);
    }
  };

  const filteredProducts = React.useMemo(() => {
    let result = MOCK_PRODUCTS.filter((product) => {
      if (activeCategory === "all") return true;
      return product.category === activeCategory;
    });

    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeCategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Catalog Title Header */}
      <div className="space-y-2 border-b border-zinc-100 dark:border-zinc-800 pb-6">
        <h1 className="text-2xl font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100">
          ALL COLLECTION
        </h1>
        <p className="text-xs text-zinc-500">
          Showing {filteredProducts.length} items
        </p>
      </div>

      {/* Category Pills & Sort Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-4 py-2 text-[11px] font-medium uppercase tracking-wider transition-colors border ${
                activeCategory === cat.slug
                  ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                  : "border-zinc-200 text-zinc-600 hover:border-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort selector */}
        <div className="flex items-center space-x-2">
          <label htmlFor="catalog-sort" className="text-[11px] uppercase tracking-wider text-zinc-500">SORT:</label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="border border-zinc-200 bg-transparent px-3 py-1.5 text-xs text-zinc-900 focus:outline-none dark:border-zinc-800 dark:text-zinc-100"
          >
            <option value="featured">FEATURED</option>
            <option value="price-low">PRICE: LOW TO HIGH</option>
            <option value="price-high">PRICE: HIGH TO LOW</option>
          </select>
        </div>
      </div>

      {/* Product List Grid */}
      <ProductGrid products={filteredProducts} />
    </div>
  );
}

export default function CatalogPage() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <ProductGrid products={[]} isLoading={true} />
        </div>
      }
    >
      <CatalogContent />
    </React.Suspense>
  );
}