"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/use-cart-store";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [selectedVariant] = React.useState(product.variants[0]);

  const primaryImage = product.images[0] || "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80";
  const secondaryImage = product.images[1] || primaryImage;

  return (
    <div className="group relative flex flex-col">
      {/* Product Image Display */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        {product.isNewArrival && (
          <span className="absolute top-3 left-3 z-10 bg-zinc-900 px-2 py-1 text-[9px] font-semibold tracking-widest uppercase text-white dark:bg-zinc-100 dark:text-zinc-900">
            NEW
          </span>
        )}

        <Link href={`/products/${product.id}`} className="relative block h-full w-full">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          {/* PERF-001: hover variant is rendered up front (preloaded with the
              card) and revealed with a CSS crossfade — hovering never swaps
              `src`, so it triggers no second fetch and no image flash. */}
          {secondaryImage !== primaryImage && (
            <Image
              src={secondaryImage}
              alt=""
              aria-hidden
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Quick Add overlay button */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <Button
            variant="primary"
            size="sm"
            className="w-full shadow-lg"
            onClick={() => addItem(product, selectedVariant)}
          >
            QUICK ADD
          </Button>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-4 space-y-1">
        <div className="flex items-baseline justify-between text-xs">
          <h2 className="font-medium text-zinc-900 dark:text-zinc-100 tracking-wide">
            <Link href={`/products/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </Link>
          </h2>
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            {formatCurrency(product.price)}
          </span>
        </div>
        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1">
          {product.subtitle}
        </p>
      </div>
    </div>
  );
}