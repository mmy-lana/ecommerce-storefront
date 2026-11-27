import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem, CartSummary } from "@/types/cart";
import { Product, ProductVariant } from "@/types/product";
import {
  TAX_RATE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from "@/lib/constants";

// BUG-004: hard cap on units per line — the mock catalog has no stock counts,
// so this bound stands in for inventory until a real backend exists.
export const MAX_ITEM_QUANTITY = 10;

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  
  // Actions
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  
  // Computed helpers
  getSummary: () => CartSummary;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, variant, quantity = 1) => {
        // BUG-004: out-of-stock variants are not sellable.
        if (!variant.inStock) return;

        const requested = Number.isFinite(quantity) ? Math.floor(quantity) : 1;
        const clampedQuantity = Math.min(Math.max(requested, 1), MAX_ITEM_QUANTITY);
        const cartItemId = `${product.id}-${variant.id}`;
        const existingItems = get().items;
        const existingItemIndex = existingItems.findIndex(
          (item) => item.id === cartItemId
        );

        if (existingItemIndex > -1) {
          const existingItem = existingItems[existingItemIndex];
          const updatedItems = [...existingItems];
          updatedItems[existingItemIndex] = {
            ...existingItem,
            quantity: Math.min(
              existingItem.quantity + clampedQuantity,
              MAX_ITEM_QUANTITY
            ),
          };
          set({ items: updatedItems, isOpen: true });
        } else {
          const newItem: CartItem = {
            id: cartItemId,
            product,
            selectedVariant: variant,
            quantity: clampedQuantity,
            addedAt: Date.now(),
          };
          set({ items: [...existingItems, newItem], isOpen: true });
        }
      },

      removeItem: (cartItemId) => {
        set({
          items: get().items.filter((item) => item.id !== cartItemId),
        });
      },

      updateQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartItemId);
          return;
        }

        const item = get().items.find((item) => item.id === cartItemId);
        if (!item) return;

        // BUG-004: clamp to [1, MAX_ITEM_QUANTITY]; an out-of-stock line can be
        // reduced or removed but never increased past what is already in the bag.
        const requested = Number.isFinite(quantity) ? Math.floor(quantity) : 1;
        const cap = item.selectedVariant.inStock
          ? MAX_ITEM_QUANTITY
          : item.quantity;
        const clampedQuantity = Math.min(
          Math.max(requested, 1),
          Math.max(1, cap)
        );

        set({
          items: get().items.map((item) =>
            item.id === cartItemId
              ? { ...item, quantity: clampedQuantity }
              : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),

      getSummary: () => {
        const items = get().items;
        const itemCount = items.reduce((total, item) => total + item.quantity, 0);
        const subtotal = items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );

        const isFreeShippingEligible =
          subtotal >= FREE_SHIPPING_THRESHOLD || itemCount === 0;
        const shipping =
          itemCount === 0
            ? 0
            : isFreeShippingEligible
            ? 0
            : STANDARD_SHIPPING_COST;
        const amountNeededForFreeShipping = Math.max(
          0,
          FREE_SHIPPING_THRESHOLD - subtotal
        );
        const tax = subtotal * TAX_RATE;
        const total = subtotal + shipping + tax;

        return {
          subtotal,
          tax,
          shipping,
          total,
          itemCount,
          isFreeShippingEligible,
          amountNeededForFreeShipping,
        };
      },
    }),
    {
      name: "aura-cart-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);