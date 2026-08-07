"use client";

import * as React from "react";
import Link from "next/link";
import { STORE_NAME, STORE_SLOGAN } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-900 dark:text-zinc-50">
              {STORE_NAME}
            </span>
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {STORE_SLOGAN}
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-900 dark:text-zinc-100 mb-4">
              Collections
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/products?category=outerwear" className="hover:text-zinc-900 dark:hover:text-zinc-100">Outerwear</Link></li>
              <li><Link href="/products?category=apparel" className="hover:text-zinc-900 dark:hover:text-zinc-100">Apparel</Link></li>
              <li><Link href="/products?category=footwear" className="hover:text-zinc-900 dark:hover:text-zinc-100">Footwear</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-zinc-900 dark:hover:text-zinc-100">Accessories</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-900 dark:text-zinc-100 mb-4">
              Assistance
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">Size Care Guide</Link></li>
              <li><Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">Order Tracking</Link></li>
              <li><Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">Client Care</Link></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
              Newsletter
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Subscribe to receive private preview access and collection updates.
            </p>
            <form className="flex space-x-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="ENTER EMAIL"
                className="w-full border border-zinc-300 dark:border-zinc-800 bg-transparent px-3 py-2 text-xs placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-100"
              />
              <button
                type="submit"
                className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest hover:bg-zinc-800"
              >
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-400 space-y-4 sm:space-y-0">
          <p>© 2026 AURA STUDIO INC. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:underline">PRIVACY POLICY</Link>
            <Link href="#" className="hover:underline">TERMS OF SERVICE</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}