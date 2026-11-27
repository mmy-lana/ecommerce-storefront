"use client";

import * as React from "react";
import Image from "next/image";
import { useCartStore } from "@/store/use-cart-store";
import { CartSummary } from "@/types/cart";
import { formatCurrency } from "@/lib/utils";

const EMPTY_SUMMARY: CartSummary = {
  subtotal: 0,
  tax: 0,
  shipping: 0,
  total: 0,
  itemCount: 0,
  isFreeShippingEligible: true,
  amountNeededForFreeShipping: 0,
};

export function OrderSummary() {
  // BUG-001: the persisted cart rehydrates after SSR renders an empty one.
  // Gate persisted values behind a hydration-safe mounted check (same pattern
  // as navbar.tsx) so the first client render matches the server HTML.
  const isMounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const items = useCartStore((state) => state.items);
  const summary = useCartStore((state) => state.getSummary)();
  const displayItems = isMounted ? items : [];
  const displaySummary = isMounted ? summary : EMPTY_SUMMARY;

  return (
    <div className="bg-zinc-50 dark:bg-zinc-900/40 p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 space-y-6">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        ORDER SUMMARY ({displaySummary.itemCount})
      </h2>

      {/* Item List */}
      <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
        {displayItems.map((item) => (
          <div key={item.id} className="flex space-x-4 items-center justify-between text-xs">
            <div className="flex items-center space-x-3">
              <div className="relative h-14 w-12 flex-shrink-0 bg-zinc-200 dark:bg-zinc-800">
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                />
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-900 text-[9px] text-white">
                  {item.quantity}
                </span>
              </div>
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{item.product.name}</p>
                <p className="text-[10px] text-zinc-500">
                  {item.selectedVariant.size} / {item.selectedVariant.color}
                </p>
              </div>
            </div>
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              {formatCurrency(item.product.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Calculation Breakdowns */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-2 text-xs">
        <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
          <span>Subtotal</span>
          <span>{formatCurrency(displaySummary.subtotal)}</span>
        </div>
        <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
          <span>Shipping</span>
          <span>{displaySummary.shipping === 0 ? "FREE" : formatCurrency(displaySummary.shipping)}</span>
        </div>
        <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
          <span>Estimated Sales Tax</span>
          <span>{formatCurrency(displaySummary.tax)}</span>
        </div>
        <div className="flex justify-between text-sm font-bold text-zinc-900 dark:text-zinc-100 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <span>Total Due</span>
          <span>{formatCurrency(displaySummary.total)}</span>
        </div>
      </div>
    </div>
  );
}