import * as React from "react";
import { Product } from "@/types/product";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
}

export function ProductGrid({ products, isLoading = false }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-4 animate-pulse">
            <div className="aspect-3/4 w-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-4 w-2/3 bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-1/3 bg-zinc-200 dark:bg-zinc-800" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-20 text-center space-y-3">
        <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-900 dark:text-zinc-100">
          No Products Found
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Try adjusting your search criteria or category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 3} />
      ))}
    </div>
  );
}