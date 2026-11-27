import type { Product, ProductVariant } from "@/types/product";

export function makeVariant(overrides: Partial<ProductVariant> = {}): ProductVariant {
  return {
    id: "v-m-black",
    size: "M",
    color: "Black",
    colorHex: "#111111",
    inStock: true,
    ...overrides,
  };
}

export function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "p-test",
    name: "Test Product",
    slug: "test-product",
    subtitle: "Test subtitle",
    description: "Test product description",
    price: 100,
    category: "apparel",
    images: [],
    variants: [],
    details: [],
    careInstructions: [],
    createdAt: "2026-01-01T00:00:00.000Z",
    ...overrides,
  };
}
