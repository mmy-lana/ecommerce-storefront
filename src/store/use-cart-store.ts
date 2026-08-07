import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem, CartSummary } from "@/types/cart";
import { Product, ProductVariant } from "@/types/product";
import {
  TAX_RATE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from "@/lib/constants";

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
        const cartItemId = `${product.id}-${variant.id}`;
        const existingItems = get().items;
        const existingItemIndex = existingItems.findIndex(
          (item) => item.id === cartItemId
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...existingItems];
          updatedItems[existingItemIndex].quantity += quantity;
          set({ items: updatedItems, isOpen: true });
        } else {
          const newItem: CartItem = {
            id: cartItemId,
            product,
            selectedVariant: variant,
            quantity,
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

        set({
          items: get().items.map((item) =>
            item.id === cartItemId ? { ...item, quantity } : item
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