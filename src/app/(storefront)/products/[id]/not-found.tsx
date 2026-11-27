import Link from "next/link";

// SEO-002: real 404 boundary for unknown product ids (replaces the soft-404
// in-page "PRODUCT NOT FOUND" block that returned HTTP 200).
export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
      <h1 className="text-lg font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
        Product Not Found
      </h1>
      <p className="text-xs text-zinc-500">The requested item does not exist in our catalog.</p>
      <div className="flex items-center justify-center gap-4 pt-4">
        <Link
          href="/products"
          className="inline-flex h-11 items-center border border-zinc-900 px-6 text-xs font-medium uppercase tracking-wider text-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-900"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center px-6 text-xs font-medium uppercase tracking-wider text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
