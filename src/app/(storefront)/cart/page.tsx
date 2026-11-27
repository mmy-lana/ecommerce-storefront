"use client";

import * as React from "react";
import Link from "next/link";
import { useCartStore } from "@/store/use-cart-store";
import { CartItem } from "@/components/features/cart/cart-item";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { ArrowRight, ShoppingBag } from "lucide-react";

export default function CartPage() {
  // BUG-001: SSR renders an empty cart; gate persisted-cart-derived rendering
  // behind a hydration-safe mounted check (same pattern as navbar.tsx) so the
  // first client render matches the server HTML.
  const isMounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { items, getSummary } = useCartStore();
  const summary = getSummary();

  if (!isMounted || items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center space-y-4">
        <ShoppingBag size={48} className="mx-auto text-zinc-300 dark:text-zinc-700" />
        <h1 className="text-sm font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
          YOUR BAG IS EMPTY
        </h1>
        <p className="text-xs text-zinc-500">Discover our current collection essential pieces.</p>
        <div className="pt-4">
          <Link href="/products">
            <Button variant="primary">SHOP CATALOG</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-2xl font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100 border-b border-zinc-100 dark:border-zinc-800 pb-6">
        SHOPPING BAG ({summary.itemCount})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart items list */}
        <div className="lg:col-span-2 divide-y divide-zinc-100 dark:divide-zinc-800">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        {/* Summary side bar */}
        <div className="bg-zinc-50 dark:bg-zinc-900/40 p-6 border border-zinc-200 dark:border-zinc-800 space-y-6 h-fit">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            SUMMARY
          </h2>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Subtotal</span>
              <span>{formatCurrency(summary.subtotal)}</span>
            </div>
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Shipping</span>
              <span>{summary.shipping === 0 ? "FREE" : formatCurrency(summary.shipping)}</span>
            </div>
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Tax</span>
              <span>{formatCurrency(summary.tax)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-zinc-900 dark:text-zinc-100 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <span>Total</span>
              <span>{formatCurrency(summary.total)}</span>
            </div>
          </div>

          <Link href="/checkout" className="block w-full">
            <Button variant="primary" className="w-full justify-between h-12">
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}