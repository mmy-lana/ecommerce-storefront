import { beforeEach, describe, expect, it } from "vitest";
import { MAX_ITEM_QUANTITY, useCartStore } from "@/store/use-cart-store";
import { makeProduct, makeVariant } from "./fixtures";

describe("cart store: actions", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [], isOpen: false });
  });

  it("addItem creates a line keyed by product+variant and opens the cart", () => {
    const product = makeProduct({ id: "p-1" });
    const variant = makeVariant({ id: "v-1" });

    useCartStore.getState().addItem(product, variant, 2);

    const { items, isOpen } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe("p-1-v-1");
    expect(items[0].quantity).toBe(2);
    expect(items[0].product).toBe(product);
    expect(items[0].selectedVariant).toBe(variant);
    expect(isOpen).toBe(true);
  });

  it("addItem merges quantities for the same product+variant", () => {
    const product = makeProduct();
    const variant = makeVariant();

    useCartStore.getState().addItem(product, variant, 1);
    useCartStore.getState().addItem(product, variant, 3);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(4);
  });

  it("addItem keeps separate lines for different variants", () => {
    const product = makeProduct();

    useCartStore.getState().addItem(product, makeVariant({ id: "v-1" }), 1);
    useCartStore.getState().addItem(product, makeVariant({ id: "v-2" }), 1);

    expect(useCartStore.getState().items).toHaveLength(2);
  });

  it("removeItem drops only the matching line", () => {
    const product = makeProduct();
    useCartStore.getState().addItem(product, makeVariant({ id: "v-1" }), 1);
    useCartStore.getState().addItem(product, makeVariant({ id: "v-2" }), 1);

    useCartStore.getState().removeItem("p-test-v-1");

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe("p-test-v-2");
  });

  it("updateQuantity sets a new quantity", () => {
    useCartStore.getState().addItem(makeProduct(), makeVariant(), 1);

    useCartStore.getState().updateQuantity("p-test-v-m-black", 5);

    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it("updateQuantity to zero removes the line", () => {
    useCartStore.getState().addItem(makeProduct(), makeVariant(), 2);

    useCartStore.getState().updateQuantity("p-test-v-m-black", 0);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("clearCart empties all lines", () => {
    useCartStore.getState().addItem(makeProduct(), makeVariant(), 1);
    useCartStore.getState().addItem(makeProduct({ id: "p-2" }), makeVariant(), 1);

    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("openCart / closeCart / toggleCart manage the drawer state", () => {
    const store = () => useCartStore.getState();

    store().openCart();
    expect(store().isOpen).toBe(true);

    store().closeCart();
    expect(store().isOpen).toBe(false);

    store().toggleCart();
    expect(store().isOpen).toBe(true);

    store().toggleCart();
    expect(store().isOpen).toBe(false);
  });
});

// BATCH-02 (BUG-004): stock and quantity bounds on the cart path.
describe("cart store: stock and quantity bounds", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [], isOpen: false });
  });

  it("addItem refuses an out-of-stock variant", () => {
    const product = makeProduct();
    const variant = makeVariant({ inStock: false });

    useCartStore.getState().addItem(product, variant, 1);

    const { items, isOpen } = useCartStore.getState();
    expect(items).toHaveLength(0);
    expect(isOpen).toBe(false);
  });

  it("addItem clamps a quantity above the per-line cap", () => {
    useCartStore.getState().addItem(makeProduct(), makeVariant(), 50);

    expect(useCartStore.getState().items[0].quantity).toBe(MAX_ITEM_QUANTITY);
  });

  it("addItem clamps a merged quantity at the per-line cap", () => {
    const product = makeProduct();
    const variant = makeVariant();

    useCartStore.getState().addItem(product, variant, 8);
    useCartStore.getState().addItem(product, variant, 5);

    expect(useCartStore.getState().items[0].quantity).toBe(MAX_ITEM_QUANTITY);
  });

  it("addItem clamps a non-positive quantity to 1", () => {
    useCartStore.getState().addItem(makeProduct(), makeVariant(), -3);

    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it("updateQuantity clamps a quantity above the per-line cap", () => {
    useCartStore.getState().addItem(makeProduct(), makeVariant(), 1);

    useCartStore.getState().updateQuantity("p-test-v-m-black", 99);

    expect(useCartStore.getState().items[0].quantity).toBe(MAX_ITEM_QUANTITY);
  });

  it("updateQuantity cannot raise an out-of-stock line but can lower it", () => {
    const variant = makeVariant();
    useCartStore.getState().addItem(makeProduct(), variant, 3);
    useCartStore.setState({
      items: [
        {
          ...useCartStore.getState().items[0],
          selectedVariant: { ...variant, inStock: false },
        },
      ],
    });

    useCartStore.getState().updateQuantity("p-test-v-m-black", 5);
    expect(useCartStore.getState().items[0].quantity).toBe(3);

    useCartStore.getState().updateQuantity("p-test-v-m-black", 2);
    expect(useCartStore.getState().items[0].quantity).toBe(2);

    useCartStore.getState().updateQuantity("p-test-v-m-black", 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
