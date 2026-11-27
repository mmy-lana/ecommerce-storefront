"use client";

import * as React from "react";
import Link from "next/link";
import { X, ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/use-cart-store";
import { CartItem } from "./cart-item";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const summary = useCartStore((state) => state.getSummary)();

  const panelRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);

  // A11Y-002: dialog keyboard contract — Escape close, focus trap, focus
  // restore, and background scroll lock while the drawer is open.
  React.useEffect(() => {
    if (!isOpen) return;

    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCart();
        return;
      }
      if (e.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          tabIndex={-1}
          className="w-screen max-w-md border-l border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 shadow-2xl flex flex-col focus:outline-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-800">
            <h2 id="cart-drawer-title" className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <ShoppingBag size={16} /> SHOPPING BAG ({summary.itemCount})
            </h2>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close"
              className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-zinc-50 dark:bg-zinc-900 px-6 py-3 border-b border-zinc-100 dark:border-zinc-800">
            {summary.isFreeShippingEligible ? (
              <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 tracking-wider uppercase text-center">
                YOU QUALIFY FOR FREE EXPRESS SHIPPING
              </p>
            ) : (
              <div className="space-y-1.5">
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 text-center">
                  ADD <span className="font-semibold text-zinc-900 dark:text-zinc-100">{formatCurrency(summary.amountNeededForFreeShipping)}</span> MORE FOR FREE SHIPPING
                </p>
                <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-800">
                  <div
                    className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (summary.subtotal / 250) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto px-6 divide-y divide-zinc-100 dark:divide-zinc-800">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center space-y-4 py-12 text-center">
                <ShoppingBag size={40} className="text-zinc-300 dark:text-zinc-700" />
                <p className="text-xs uppercase tracking-widest text-zinc-500">Your bag is empty</p>
                <Button variant="outline" size="sm" onClick={closeCart}>
                  EXPLORE CATALOG
                </Button>
              </div>
            ) : (
              items.map((item) => <CartItem key={item.id} item={item} />)
            )}
          </div>

          {/* Footer Summary & Checkout action */}
          {items.length > 0 && (
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 space-y-4 bg-zinc-50/50 dark:bg-zinc-900/50">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Subtotal</span>
                  <span>{formatCurrency(summary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Estimated Shipping</span>
                  <span>{summary.shipping === 0 ? "FREE" : formatCurrency(summary.shipping)}</span>
                </div>
                {/* BUG-002: the total always included 8% tax — show the row so the
                    displayed components sum exactly to the displayed total. */}
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Estimated Tax</span>
                  <span>{formatCurrency(summary.tax)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-zinc-900 dark:text-zinc-100 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <span>Total</span>
                  <span>{formatCurrency(summary.total)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <Link href="/checkout" onClick={closeCart} className="w-full block">
                  <Button variant="primary" className="w-full justify-between h-12">
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight size={16} />
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" className="w-full" onClick={closeCart}>
                  CONTINUE SHOPPING
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}