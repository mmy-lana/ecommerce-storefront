import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/store/use-cart-store";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  TAX_RATE,
} from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { makeProduct, makeVariant } from "./fixtures";

describe("cart store: getSummary()", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [], isOpen: false });
  });

  it("returns an all-zero summary for an empty cart", () => {
    const summary = useCartStore.getState().getSummary();

    expect(summary.itemCount).toBe(0);
    expect(summary.subtotal).toBe(0);
    expect(summary.tax).toBe(0);
    expect(summary.shipping).toBe(0);
    expect(summary.total).toBe(0);
    expect(summary.isFreeShippingEligible).toBe(true);
    expect(summary.amountNeededForFreeShipping).toBe(FREE_SHIPPING_THRESHOLD);
  });

  it("adds tax and flat-rate shipping below the free-shipping threshold", () => {
    const { addItem } = useCartStore.getState();
    addItem(makeProduct({ price: 100 }), makeVariant(), 1);

    const summary = useCartStore.getState().getSummary();

    expect(summary.subtotal).toBe(100);
    expect(summary.tax).toBeCloseTo(100 * TAX_RATE, 10);
    expect(summary.shipping).toBe(STANDARD_SHIPPING_COST);
    expect(summary.total).toBeCloseTo(100 + STANDARD_SHIPPING_COST + 100 * TAX_RATE, 10);
    expect(summary.isFreeShippingEligible).toBe(false);
    expect(summary.amountNeededForFreeShipping).toBeCloseTo(150, 10);
  });

  it("grants free shipping at exactly the $250 threshold", () => {
    const { addItem } = useCartStore.getState();
    addItem(makeProduct({ price: FREE_SHIPPING_THRESHOLD }), makeVariant(), 1);

    const summary = useCartStore.getState().getSummary();

    expect(summary.subtotal).toBe(FREE_SHIPPING_THRESHOLD);
    expect(summary.shipping).toBe(0);
    expect(summary.isFreeShippingEligible).toBe(true);
    expect(summary.amountNeededForFreeShipping).toBe(0);
  });

  it("still charges shipping one cent below the threshold (boundary)", () => {
    const { addItem } = useCartStore.getState();
    addItem(makeProduct({ price: FREE_SHIPPING_THRESHOLD - 0.01 }), makeVariant(), 1);

    const summary = useCartStore.getState().getSummary();

    expect(summary.subtotal).toBeCloseTo(249.99, 10);
    expect(summary.shipping).toBe(STANDARD_SHIPPING_COST);
    expect(summary.isFreeShippingEligible).toBe(false);
    expect(summary.amountNeededForFreeShipping).toBeCloseTo(0.01, 10);
  });

  it("sums prices and quantities across multiple line items", () => {
    const { addItem } = useCartStore.getState();
    addItem(makeProduct({ id: "p-a", price: 10 }), makeVariant({ id: "v1" }), 3);
    addItem(makeProduct({ id: "p-b", price: 25 }), makeVariant({ id: "v2" }), 2);

    const summary = useCartStore.getState().getSummary();

    expect(summary.itemCount).toBe(5);
    expect(summary.subtotal).toBe(80);
    expect(summary.shipping).toBe(STANDARD_SHIPPING_COST);
  });

  it("keeps full precision internally while currency display rounds to cents (rounding lock)", () => {
    const { addItem } = useCartStore.getState();
    addItem(makeProduct({ price: 249.99 }), makeVariant(), 1);

    const summary = useCartStore.getState().getSummary();

    expect(summary.tax).toBeCloseTo(249.99 * TAX_RATE, 6);
    expect(summary.total).toBeCloseTo(249.99 + STANDARD_SHIPPING_COST + 249.99 * TAX_RATE, 6);
    expect(formatCurrency(summary.tax)).toBe("$20.00");
    expect(formatCurrency(summary.total)).toBe("$284.99");
  });
});
