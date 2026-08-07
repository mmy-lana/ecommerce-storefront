"use client";

import * as React from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { MOCK_PRODUCTS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/use-cart-store";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Truck, RefreshCw } from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params?.id as string;

  const product = MOCK_PRODUCTS.find((p) => p.id === productId || p.slug === productId);

  const [selectedVariantId, setSelectedVariantId] = React.useState<string | null>(null);
  const [selectedImageUrl, setSelectedImageUrl] = React.useState<string | null>(null);

  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <h2 className="text-lg font-bold uppercase tracking-wider">PRODUCT NOT FOUND</h2>
        <p className="text-xs text-zinc-500">The requested item does not exist in our catalog.</p>
      </div>
    );
  }

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const selectedImage = selectedImageUrl ?? product.images[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Gallery Column */}
        <div className="space-y-4">
          <div className="relative aspect-3/4 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
            <Image
              src={selectedImage}
              alt={product.name}
              fill
              priority
              className="object-cover object-center"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex space-x-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageUrl(img)}
                  className={`relative h-20 w-16 overflow-hidden border ${
                    selectedImage === img
                      ? "border-zinc-900 dark:border-zinc-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="Thumbnail" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Spec Column */}
        <div className="space-y-8 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide text-zinc-900 dark:text-zinc-100">
              {product.name}
            </h1>
            <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
              {formatCurrency(product.price)}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-b border-zinc-100 dark:border-zinc-800 py-4">
              {product.description}
            </p>
          </div>

          {/* Size Variant Picker */}
          <div className="space-y-3">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              SELECT SIZE
            </label>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`h-11 px-6 text-xs font-medium uppercase tracking-wider border transition-colors ${
                    selectedVariant.id === variant.id
                      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                      : "border-zinc-200 text-zinc-900 hover:border-zinc-900 dark:border-zinc-800 dark:text-zinc-100"
                  }`}
                >
                  {variant.size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart CTA */}
          <Button
            variant="primary"
            size="lg"
            className="w-full h-14"
            onClick={() => addItem(product, selectedVariant)}
          >
            ADD TO BAG — {formatCurrency(product.price)}
          </Button>

          {/* Service Guarantee Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-100 dark:border-zinc-800 text-[10px] uppercase tracking-wider text-zinc-500">
            <div className="flex items-center space-x-2">
              <Truck size={16} />
              <span>COMPLIMENTARY SHIPPING</span>
            </div>
            <div className="flex items-center space-x-2">
              <RefreshCw size={16} />
              <span>30-DAY RETURNS</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck size={16} />
              <span>GENUINE QUALITY GUARANTEE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}