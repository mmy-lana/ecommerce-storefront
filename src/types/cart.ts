import { Product, ProductVariant } from "./product";

export interface CartItem {
  id: string; // Unique cart item ID (product.id + variant specs)
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
  addedAt: number;
}

export interface CartSummary {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  itemCount: number;
  isFreeShippingEligible: boolean;
  amountNeededForFreeShipping: number;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface PaymentDetails {
  cardHolderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  summary: CartSummary;
  shippingAddress: ShippingAddress;
  paymentMethod: "credit_card" | "apple_pay" | "paypal";
  createdAt: string;
  status: "pending" | "processing" | "completed";
}