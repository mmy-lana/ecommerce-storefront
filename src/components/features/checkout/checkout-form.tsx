"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export interface CheckoutFormValues {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

export type CheckoutFormErrors = Partial<Record<keyof CheckoutFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Pure checkout validation (no DOM / HTML5 constraint reliance), unit-tested in
 * `tests/checkout-validation.test.ts`. The demo never accepts card data.
 */
export function validateCheckoutForm(values: CheckoutFormValues): CheckoutFormErrors {
  const errors: CheckoutFormErrors = {};

  const email = values.email.trim();
  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";
  if (!values.address.trim()) errors.address = "Address is required.";
  if (!values.city.trim()) errors.city = "City is required.";
  if (!values.state.trim()) errors.state = "State is required.";
  if (!values.postalCode.trim()) errors.postalCode = "Postal code is required.";

  return errors;
}

const DEMO_TEST_CARD = {
  cardNumber: "4242 4242 4242 4242",
  expiry: "12/34",
  cvv: "123",
} as const;

export function CheckoutForm() {
  const router = useRouter();
  // BUG-001: gate persisted-cart-derived rendering behind a hydration-safe
  // mounted check (same pattern as navbar.tsx) — SSR renders the empty state
  // and the first client render must match it until rehydration settles.
  const isMounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { items, getSummary, clearCart } = useCartStore();
  const summary = getSummary();

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = React.useState(false);

  const [formData, setFormData] = React.useState<CheckoutFormValues>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(validateCheckoutForm(formData)).length > 0) return;
    setIsSubmitting(true);

    // Simulate order placement (demo only — nothing is persisted or sent)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccessModalOpen(true);
      clearCart();
    }, 1500);
  };

  const handleFinish = () => {
    setIsSuccessModalOpen(false);
    router.push("/");
  };

  if ((!isMounted || items.length === 0) && !isSuccessModalOpen) {
    return (
      <div className="py-12 text-center space-y-4">
        <p className="text-xs uppercase tracking-widest text-zinc-500">Your shopping bag is empty.</p>
        <Button variant="primary" onClick={() => router.push("/products")}>
          RETURN TO SHOPPING
        </Button>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Contact Information */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            1. Contact Details
          </h2>
          <Input
            label="EMAIL ADDRESS"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="client@aura.com"
          />
        </div>

        {/* Shipping Address */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            2. Shipping Address
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="FIRST NAME"
              name="firstName"
              required
              value={formData.firstName}
              onChange={handleChange}
            />
            <Input
              label="LAST NAME"
              name="lastName"
              required
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
          <Input
            label="ADDRESS"
            name="address"
            required
            value={formData.address}
            onChange={handleChange}
            placeholder="123 Avenue Montaigne"
          />
          <div className="grid grid-cols-3 gap-4">
            <Input label="CITY" name="city" required value={formData.city} onChange={handleChange} />
            <Input label="STATE" name="state" required value={formData.state} onChange={handleChange} />
            <Input label="POSTAL CODE" name="postalCode" required value={formData.postalCode} onChange={handleChange} />
          </div>
        </div>

        {/* Payment details — demo placeholders, no payment is processed (SEC-002) */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            3. Payment Details
          </h2>
          <div
            role="note"
            className="border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200"
          >
            <span className="font-bold uppercase tracking-widest">
              Demo — no payment is processed.
            </span>{" "}
            This storefront is a demo. Nothing is charged, no card data is collected, and no
            information leaves your browser.
          </div>
          <Input
            label="CARD NUMBER (DEMO TEST CARD)"
            name="cardNumber"
            readOnly
            tabIndex={-1}
            autoComplete="off"
            aria-label="Demo test card number, not a real card"
            value={DEMO_TEST_CARD.cardNumber}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="EXPIRY DATE (DEMO)"
              name="expiry"
              readOnly
              tabIndex={-1}
              autoComplete="off"
              aria-label="Demo expiry date"
              value={DEMO_TEST_CARD.expiry}
            />
            <Input
              label="CVV (DEMO)"
              name="cvv"
              readOnly
              tabIndex={-1}
              autoComplete="off"
              aria-label="Demo CVV"
              value={DEMO_TEST_CARD.cvv}
            />
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          className="w-full h-14"
        >
          COMPLETE PURCHASE ({formatCurrency(summary.total)})
        </Button>
      </form>

      {/* Order Confirmation Modal — explicit simulation disclosure (BUG-003) */}
      <Modal isOpen={isSuccessModalOpen} onClose={handleFinish} title="DEMO ORDER SIMULATED">
        <div className="text-center space-y-4 py-4">
          <div className="flex justify-center text-emerald-600">
            <CheckCircle2 size={48} />
          </div>
          <h3 className="text-base font-medium tracking-tight text-zinc-900 dark:text-zinc-50">
            NO ORDER WAS PLACED
          </h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            This checkout is a demo. Your order was simulated in the browser — no payment
            was taken, no order or order number was created, and no confirmation email
            will be sent.
          </p>
          <Button variant="primary" onClick={handleFinish} className="w-full mt-4">
            BACK TO STOREFRONT
          </Button>
        </div>
      </Modal>
    </>
  );
}