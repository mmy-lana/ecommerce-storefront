"use client";

import * as React from "react";
import Link from "next/link";
import { ShoppingBag, LayoutGrid, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/use-cart-store";
import { STORE_NAME, CATEGORIES } from "@/lib/constants";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const isMounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  
  const toggleCart = useCartStore((state) => state.toggleCart);
  const items = useCartStore((state) => state.items);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="border-b border-zinc-100 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Mobile menu toggle */}
        <button
          type="button"
          className="lg:hidden p-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Brand logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="text-lg font-bold tracking-[0.25em] uppercase text-zinc-900 dark:text-zinc-50"
          >
            {STORE_NAME}
          </Link>
        </div>

        {/* Desktop category links */}
        <div className="hidden lg:flex lg:items-center lg:space-x-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.slug === "all" ? "/products" : `/products?category=${cat.slug}`}
              className="py-2 text-xs uppercase tracking-widest text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Right action icons */}
        <div className="flex items-center space-x-5">
          <Link
            href="/products"
            className="flex h-11 w-11 items-center justify-center text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            aria-label="Browse all products"
            title="Browse all products"
          >
            <LayoutGrid size={19} />
          </Link>

          <button
            type="button"
            onClick={toggleCart}
            className="relative p-1 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            aria-label={isMounted && itemCount > 0 ? `Open Shopping Bag, ${itemCount} item${itemCount === 1 ? "" : "s"}` : "Open Shopping Bag"}
          >
            <ShoppingBag size={19} />
            {isMounted && itemCount > 0 && (
              <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-900 text-[9px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="border-b border-zinc-100 bg-white px-4 py-6 lg:hidden dark:border-zinc-800 dark:bg-zinc-950 space-y-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.slug === "all" ? "/products" : `/products?category=${cat.slug}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-xs uppercase tracking-widest text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}