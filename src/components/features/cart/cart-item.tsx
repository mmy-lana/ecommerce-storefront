"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus } from "lucide-react";
import { CartItem as CartItemType } from "@/types/cart";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/use-cart-store";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex space-x-4 py-4 border-b border-zinc-100 dark:border-zinc-800 last:border-none">
      {/* Thumbnail */}
      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={item.product.images[0]}
          alt={item.product.name}
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Item info */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex justify-between text-xs font-medium text-zinc-900 dark:text-zinc-100">
            <Link
              href={`/products/${item.product.id}`}
              className="hover:underline tracking-wide"
            >
              {item.product.name}
            </Link>
            <span>{formatCurrency(item.product.price * item.quantity)}</span>
          </div>
          <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            SIZE: {item.selectedVariant.size} | COLOR: {item.selectedVariant.color}
          </p>
        </div>

        {/* Quantity control & remove */}
        <div className="flex items-center justify-between text-xs mt-3">
          <div className="flex items-center border border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              aria-label="Decrease quantity"
            >
              <Minus size={12} />
            </button>
            <span className="px-3 text-[11px] font-medium text-zinc-900 dark:text-zinc-100">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              aria-label="Increase quantity"
            >
              <Plus size={12} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="flex h-11 w-11 items-center justify-center text-zinc-400 hover:text-red-600 transition-colors"
            aria-label="Remove item"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}