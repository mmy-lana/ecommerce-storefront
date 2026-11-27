"use client";

import * as React from "react";
import Link from "next/link";
import { STORE_NAME, STORE_SLOGAN } from "@/lib/constants";

// UI-001: no dead placeholder-anchor links remain — non-functional services
// are shown as plain text with an explicit demo notice, and the newsletter
// form visibly declares itself a demo and acknowledges submissions without
// collecting data.
export function Footer() {
  const [newsletterSubmitted, setNewsletterSubmitted] = React.useState(false);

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
            <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-900 dark:text-zinc-100 mb-4">
              Collections
            </p>
            <ul className="space-y-2 text-xs">
              <li><Link href="/products?category=outerwear" className="inline-block py-2 hover:text-zinc-900 dark:hover:text-zinc-100">Outerwear</Link></li>
              <li><Link href="/products?category=apparel" className="inline-block py-2 hover:text-zinc-900 dark:hover:text-zinc-100">Apparel</Link></li>
              <li><Link href="/products?category=footwear" className="inline-block py-2 hover:text-zinc-900 dark:hover:text-zinc-100">Footwear</Link></li>
              <li><Link href="/products?category=accessories" className="inline-block py-2 hover:text-zinc-900 dark:hover:text-zinc-100">Accessories</Link></li>
            </ul>
          </div>

          {/* Customer Support — listed as plain text: not implemented in this demo */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-900 dark:text-zinc-100 mb-4">
              Assistance
            </p>
            <ul className="space-y-2 text-xs">
              <li><span className="inline-block py-2">Shipping & Returns</span></li>
              <li><span className="inline-block py-2">Size Care Guide</span></li>
              <li><span className="inline-block py-2">Order Tracking</span></li>
              <li><span className="inline-block py-2">Client Care</span></li>
            </ul>
            <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Demo storefront — these services are not implemented.
            </p>
          </div>

          {/* Newsletter Subscription — demo only, nothing is collected */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
              Newsletter
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Join the list for private preview access and collection updates (demo
              only — nothing is sent or stored).
            </p>
            <form
              className="flex space-x-2"
              onSubmit={(e) => {
                e.preventDefault();
                setNewsletterSubmitted(true);
              }}
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                placeholder="ENTER EMAIL"
                aria-describedby="footer-newsletter-note"
                className="w-full border border-zinc-300 dark:border-zinc-800 bg-transparent px-3 py-2 text-xs placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-100"
              />
              <button
                type="submit"
                className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest hover:bg-zinc-800"
              >
                JOIN
              </button>
            </form>
            <p id="footer-newsletter-note" className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Demo only — no address is sent or stored.
            </p>
            {newsletterSubmitted && (
              <p role="status" className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Thanks — this is a demo, so no email was sent or stored.
              </p>
            )}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-400 space-y-4 sm:space-y-0">
          <p>© 2026 AURA STUDIO INC. ALL RIGHTS RESERVED.</p>
          <p>DEMO STOREFRONT — NO DATA IS COLLECTED.</p>
        </div>
      </div>
    </footer>
  );
}
