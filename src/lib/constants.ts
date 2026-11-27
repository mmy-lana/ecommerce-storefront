import { Product } from "@/types/product";

export const STORE_NAME = "AURA STUDIO";
export const STORE_SLOGAN = "Aesthetic minimalism for the modern wardrobe.";
export const CURRENCY_CODE = "USD";
export const CURRENCY_SYMBOL = "$";

export const TAX_RATE = 0.08; // 8% sales tax
export const FREE_SHIPPING_THRESHOLD = 250; // $250 for free shipping
export const STANDARD_SHIPPING_COST = 15;

export const CATEGORIES = [
  { id: "all", name: "All Products", slug: "all" },
  { id: "outerwear", name: "Outerwear", slug: "outerwear" },
  { id: "apparel", name: "Apparel", slug: "apparel" },
  { id: "footwear", name: "Footwear", slug: "footwear" },
  { id: "accessories", name: "Accessories", slug: "accessories" },
] as const;

// TODO: Replace mock Unsplash CDN image URLs with official high-res studio production asset URLs.
// Mock stock imagery is hotlinked from images.unsplash.com under the Unsplash License;
// per-source attribution and mock-data status are documented in NOTICE and the README.
export const MOCK_PRODUCTS: Product[] = [
  // --- OUTERWEAR (3 Items) ---
  {
    id: "aura-01",
    name: "Minimalist Cashmere Overcoat",
    slug: "minimalist-cashmere-overcoat",
    subtitle: "Double-faced Italian wool cashmere blend",
    description: "Architectural silhouette engineered with fluid double-faced cashmere. Hand-finished seams deliver structured elegance with weightless insulation.",
    price: 890,
    category: "outerwear",
    featured: true,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=1000&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&q=80"
    ],
    variants: [
      { id: "v1-s", size: "S", color: "Camel", colorHex: "#C19A6B", inStock: true },
      { id: "v1-m", size: "M", color: "Camel", colorHex: "#C19A6B", inStock: true },
      { id: "v1-l", size: "L", color: "Camel", colorHex: "#C19A6B", inStock: true }
    ],
    details: ["90% Virgin Wool, 10% Cashmere", "Unlined interior with hand-bound seams", "Horn button closures", "Made in Italy"],
    careInstructions: ["Dry clean only", "Store on padded coat hanger"],
    createdAt: "2026-08-01",
  },
  {
    id: "aura-05",
    name: "Structured Wool Trench Coat",
    slug: "structured-wool-trench-coat",
    subtitle: "Belted trench coat in heavy Melton wool",
    description: "Modern iteration of the classic trench coat with oversized lapels and a detachable waist tie belt.",
    price: 950,
    category: "outerwear",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=1000&q=80"
    ],
    variants: [
      { id: "v5-s", size: "S", color: "Charcoal", colorHex: "#2C2C2C", inStock: true },
      { id: "v5-m", size: "M", color: "Charcoal", colorHex: "#2C2C2C", inStock: true }
    ],
    details: ["100% Heavyweight Melton Wool", "Storm flap back detail", "Deep welt waist pockets"],
    careInstructions: ["Dry clean only", "Steam iron low heat"],
    createdAt: "2026-08-02",
  },
  {
    id: "aura-06",
    name: "Cropped Biker Jacket",
    slug: "cropped-biker-jacket",
    subtitle: "Heavyweight suppleskin leather with silver hardware",
    description: "Cropped biker silhouette tailored from soft full-grain leather with minimal asymmetric zip hardware.",
    price: 1100,
    category: "outerwear",
    featured: false,
    isNewArrival: true,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1000&q=80",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=1000&q=80"
    ],
    variants: [
      { id: "v6-s", size: "S", color: "Black", colorHex: "#000000", inStock: true },
      { id: "v6-m", size: "M", color: "Black", colorHex: "#000000", inStock: true }
    ],
    details: ["100% Lambskin Leather", "Cupro lining", "Custom nickel hardware"],
    careInstructions: ["Professional leather clean only"],
    createdAt: "2026-08-03",
  },

  // --- APPAREL (3 Items) ---
  {
    id: "aura-02",
    name: "Tailored Oversized Blazer",
    slug: "tailored-oversized-blazer",
    subtitle: "Structured shoulders in heavyweight wool gabardine",
    description: "Relaxed tailoring meets sharp proportions. Designed with exaggerated shoulders and clean notched lapels for effortless modern layering.",
    price: 640,
    category: "apparel",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1000&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=1000&q=80"
    ],
    variants: [
      { id: "v2-xs", size: "XS", color: "Terracotta", colorHex: "#C86A4B", inStock: true },
      { id: "v2-s", size: "S", color: "Terracotta", colorHex: "#C86A4B", inStock: true },
      { id: "v2-m", size: "M", color: "Terracotta", colorHex: "#C86A4B", inStock: true }
    ],
    details: ["100% Wool Gabardine", "Viscose lining", "Welt chest pocket & flap waist pockets"],
    careInstructions: ["Dry clean only", "Steam iron low heat"],
    createdAt: "2026-08-02",
  },
  {
    id: "aura-07",
    name: "Pleated Wide-Leg Trousers",
    slug: "pleated-wide-leg-trousers",
    subtitle: "High-waisted tailored trousers in virgin wool",
    description: "Deep double front pleats create a fluid, voluminous drape. High-rise fit with hidden hook-and-eye closure.",
    price: 420,
    category: "apparel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&q=80",
      "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=1000&q=80"
    ],
    variants: [
      { id: "v7-s", size: "S", color: "Charcoal", colorHex: "#36454F", inStock: true },
      { id: "v7-m", size: "M", color: "Charcoal", colorHex: "#36454F", inStock: true }
    ],
    details: ["100% Virgin Wool", "Side slash pockets", "Cuffed hemline"],
    careInstructions: ["Dry clean only"],
    createdAt: "2026-08-04",
  },
  {
    id: "aura-08",
    name: "Heavyweight Cotton Knit Sweatshirt",
    slug: "heavyweight-cotton-knit-sweatshirt",
    subtitle: "450gsm organic french terry crewneck",
    description: "Dense loopback french terry with dropped shoulders and ribbed neck trim. Minimalist essential for daily wear.",
    price: 280,
    category: "apparel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1000&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1000&q=80"
    ],
    variants: [
      { id: "v8-s", size: "S", color: "Off White", colorHex: "#FAF9F6", inStock: true },
      { id: "v8-m", size: "M", color: "Off White", colorHex: "#FAF9F6", inStock: true },
      { id: "v8-l", size: "L", color: "Off White", colorHex: "#FAF9F6", inStock: true }
    ],
    details: ["100% Organic Cotton", "450gsm Heavyweight loopback", "Pre-shrunk finish"],
    careInstructions: ["Machine wash cold delicates", "Line dry in shade"],
    createdAt: "2026-08-05",
  },

  // --- FOOTWEAR (3 Items) ---
  {
    id: "aura-03",
    name: "Monochrome Leather Chelsea Boot",
    slug: "monochrome-leather-chelsea-boot",
    subtitle: "Smooth calfskin with lugged outsole",
    description: "Handcrafted calfskin leather upper with high-density rubber platform sole. Sleek elastic side gussets guarantee smooth entry and lasting comfort.",
    price: 520,
    category: "footwear",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1000&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1000&q=80"
    ],
    variants: [
      { id: "v3-s", size: "S", color: "Nero", colorHex: "#111111", inStock: true },
      { id: "v3-m", size: "M", color: "Nero", colorHex: "#111111", inStock: true }
    ],
    details: ["100% Calf Leather Upper", "Vibram rubber outsole", "Pull tabs on collar"],
    careInstructions: ["Condition with neutral leather balm", "Store in dust bags"],
    createdAt: "2026-08-03",
  },
  {
    id: "aura-09",
    name: "Minimalist Calfskin Sneaker",
    slug: "minimalist-calfskin-sneaker",
    subtitle: "Low-top leather trainer with margom sole",
    description: "Clean silhouette crafted from Italian Nappa calfskin. Padded leather footbed for effortless, continuous comfort.",
    price: 380,
    category: "footwear",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=1000&q=80"
    ],
    variants: [
      { id: "v9-s", size: "S", color: "White", colorHex: "#FFFFFF", inStock: true },
      { id: "v9-m", size: "M", color: "White", colorHex: "#FFFFFF", inStock: true }
    ],
    details: ["Full-grain Italian Nappa Leather", "Rubber cupsole", "Cotton waxed laces"],
    careInstructions: ["Wipe clean with soft damp cloth"],
    createdAt: "2026-08-05",
  },
  {
    id: "aura-10",
    name: "Sculptural Leather Loafers",
    slug: "sculptural-leather-loafers",
    subtitle: "Penny loafer with squared apron toe",
    description: "Polished smooth leather loafers featuring a distinctive squared toe and lightweight rubber stacking heel.",
    price: 460,
    category: "footwear",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=1000&q=80",
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=1000&q=80"
    ],
    variants: [
      { id: "v10-s", size: "S", color: "Espresso", colorHex: "#3B2F2F", inStock: true },
      { id: "v10-m", size: "M", color: "Espresso", colorHex: "#3B2F2F", inStock: true }
    ],
    details: ["Brush-off calf leather", "Blake stitched welt", "Leather lining"],
    careInstructions: ["Apply matching shoe polish periodically"],
    createdAt: "2026-08-06",
  },

  // --- ACCESSORIES (3 Items) ---
  {
    id: "aura-04",
    name: "Architectural Tote Bag",
    slug: "architectural-tote-bag",
    subtitle: "Structured full-grain leather tote",
    description: "Geometric silhouette sculpted from vegetable-tanned Italian leather. Minimalist hardware with magnetic top closure.",
    price: 480,
    category: "accessories",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1000&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1000&q=80"
    ],
    variants: [
      { id: "v4-m", size: "M", color: "Crimson", colorHex: "#990000", inStock: true }
    ],
    details: ["Full-grain Italian calfskin", "Interior zip pocket", "Fits 15-inch laptop"],
    careInstructions: ["Avoid prolonged water contact", "Clean with microfibre cloth"],
    createdAt: "2026-08-04",
  },
  {
    id: "aura-11",
    name: "Minimalist Acetate Sunglasses",
    slug: "minimalist-acetate-sunglasses",
    subtitle: "Japanese hand-polished acetate frames",
    description: "Square silhouette with dark tinted UV400 lenses and custom core wire temples.",
    price: 260,
    category: "accessories",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1000&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1000&q=80"
    ],
    variants: [
      { id: "v11-m", size: "M", color: "Black", colorHex: "#000000", inStock: true }
    ],
    details: ["Hand-crafted Japanese Acetate", "100% UV400 protection lenses", "Includes hard case"],
    careInstructions: ["Clean with lens microfibre cloth"],
    createdAt: "2026-08-06",
  },
  {
    id: "aura-12",
    name: "Vegetable-Tanned Leather Wallet",
    slug: "vegetable-tanned-leather-wallet",
    subtitle: "Bifold cardholder with hand-painted edges",
    description: "Sleek compact wallet designed with 6 credit card slots and a main bill compartment.",
    price: 150,
    category: "accessories",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000&q=80",
      "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=1000&q=80"
    ],
    variants: [
      { id: "v12-m", size: "M", color: "Tan", colorHex: "#D2B48C", inStock: true }
    ],
    details: ["Vegetable-tanned leather", "6 card slots", "Debossed logo detail"],
    careInstructions: ["Condition with clear leather cream"],
    createdAt: "2026-08-07",
  }
];