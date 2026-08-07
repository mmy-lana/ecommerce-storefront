# AURA STUDIO — E-Commerce Storefront

A premium, minimalist retail e-commerce storefront engineered with **Next.js 16 (App Router)**, **Tailwind CSS v4**, and **Zustand** featuring local storage persistent cart management and checkout flow.

🔗 **Live Demo:** [https://ecommerce-storefront-five-zeta.vercel.app](https://ecommerce-storefront-five-zeta.vercel.app)

---

## 🌟 Key Features

- **Persisted Shopping Bag:** Real-time state management using Zustand with `localStorage` persistence and hydration guards.
- **Interactive Slide-over Cart Drawer:** Instant item preview, quantity controls, free express shipping progress bar, and calculations.
- **Product Catalog & Dynamic Route Filtering:** Deep-linked category filtering (`/products?category=...`) synchronized with browser URL parameters.
- **Product Detail View (PDP):** Size variant selector, image galleries, product specifications, and instant add-to-bag actions.
- **Complete Checkout System:** Order summary, tax/shipping breakdown, interactive client form validation, and simulated confirmation modals.
- **High-End Fashion Aesthetic:** Modern dark/light minimalist retail theme, sharp typography, and responsive layouts.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router & Turbopack)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React Icons
- **State Management:** Zustand (`zustand/middleware` with LocalStorage persist)
- **Language:** TypeScript
- **Deployment:** Vercel

---

## 📁 Project Architecture (Atomic & Domain-Driven)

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

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ecommerce-storefront.git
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
