export type CategoryId = "all" | "outerwear" | "apparel" | "footwear" | "accessories";

export interface ProductVariant {
  id: string;
  size: "XS" | "S" | "M" | "L" | "XL";
  color: string;
  colorHex: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: CategoryId;
  images: string[];
  variants: ProductVariant[];
  featured?: boolean;
  isNewArrival?: boolean;
  details: string[];
  careInstructions: string[];
  createdAt: string;
}

export interface ProductFilter {
  category: CategoryId;
  searchQuery: string;
  sortBy: "featured" | "price-low" | "price-high" | "newest";
  minPrice?: number;
  maxPrice?: number;
}