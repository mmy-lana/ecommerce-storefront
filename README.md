# AURA STUDIO — E-Commerce Storefront

A premium, minimalist retail e-commerce storefront engineered with **Next.js 16 (App Router)**, **Tailwind CSS v4**, and **Zustand** featuring local storage persistent cart management and checkout flow.

**Live Demo:** [https://ecommerce-storefront-five-zeta.vercel.app](https://ecommerce-storefront-five-zeta.vercel.app)

---

## Key Features

- **Persisted Shopping Bag:** Real-time state management using Zustand with `localStorage` persistence and hydration-safe mounted-state guards (the server-rendered empty state is shown until rehydration settles).
- **Interactive Slide-over Cart Drawer:** Instant item preview, quantity controls, free express shipping progress bar, and full tax/shipping calculations.
- **Product Catalog & Dynamic Route Filtering:** Deep-linked category filtering (`/products?category=...`) synchronized with browser URL parameters.
- **Product Detail View (PDP):** Size variant selector, image gallery with thumbnails, product description, and instant add-to-bag actions.
- **Complete Checkout System:** Order summary, tax/shipping breakdown, client-side form validation (required fields and email-format checks), and simulated confirmation modals that explicitly disclose no order is placed.
- **High-End Fashion Aesthetic:** Modern dark/light minimalist retail theme, sharp typography, and responsive layouts.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router & Turbopack)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React Icons
- **State Management:** Zustand (`zustand/middleware` with LocalStorage persist)
- **Language:** TypeScript
- **Deployment:** Vercel

---

## Project Architecture (Atomic & Domain-Driven)

```text
src/
├── app/                  # Next.js App Router Page Routes
│   ├── (storefront)/     # Domain Route Group (Cart, Checkout, Products)
│   ├── globals.css       # Tailwind v4 Global Styles
│   ├── layout.tsx        # Root Layout with Header, CartDrawer & Footer
│   └── page.tsx          # Homepage Editorial Campaign View
├── components/
│   ├── ui/               # Reusable Atomic Elements (Button, Input, Card, Modal)
│   ├── layout/           # Shared Page Structure (Header, Navbar, Footer)
│   └── features/         # Domain-Driven Features (Cart, Products, Checkout)
├── lib/                  # Store Constants & Utility Helpers
├── store/                # Zustand Cart State Store
└── types/                # Domain TypeScript Declarations
```

---

## Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mmy-lana/ecommerce-storefront.git
   cd ecommerce-storefront
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Run the production server:**
   ```bash
   npm run start
   ```

6. **Run the test suite:**
   ```bash
   npm test
   ```

### Runtime Requirements

- **Node.js ≥ 20.9.0** (required by Next.js 16; also declared in the `engines` field of `package.json`).
- npm 10+ recommended.

### Deployment

The live demo is deployed on **Vercel**. Push to `main` (or open a pull request for a preview deployment) and Vercel builds with the default Next.js preset (`next build` → `next start`). No extra configuration is required — `next.config.ts` only allows the Unsplash image host (`images.unsplash.com`) and adds baseline security headers (report-only CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).

---

## License & Attribution

- **Code:** [MIT](./LICENSE) — Copyright © 2026 Muhammad Maulana Yusuf. The `license` field in `package.json` is set to `"MIT"` for machine-readable tooling (GitHub license detection, SBOM generators).
- **Product & hero imagery:** stock photos hotlinked from [Unsplash](https://unsplash.com) (`images.unsplash.com`) under the [Unsplash License](https://unsplash.com/license) — free to use with attribution appreciated. Per-photo credits are collected in [NOTICE](./NOTICE). The photos are placeholders and do not depict the named products.
- **Demo data:** the catalog (products, prices, variants) is bundled mock data (`src/lib/constants.ts`). Checkout is a simulation — no payment is processed, no order is created, and no information leaves your browser.
