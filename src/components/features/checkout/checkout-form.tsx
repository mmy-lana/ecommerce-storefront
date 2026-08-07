"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export function CheckoutForm() {
  const router = useRouter();
  const { items, getSummary, clearCart } = useCartStore();
  const summary = getSummary();

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = React.useState(false);
  const [completedOrderNumber, setCompletedOrderNumber] = React.useState("");

  const [formData, setFormData] = React.useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate order placement
    setTimeout(() => {
      const orderNum = `AURA-${Math.floor(100000 + Math.random() * 900000)}`;
      setCompletedOrderNumber(orderNum);
      setIsSubmitting(false);
      setIsSuccessModalOpen(true);
      clearCart();
    }, 1500);
  };

  const handleFinish = () => {
    setIsSuccessModalOpen(false);
    router.push("/");
  };

  if (items.length === 0 && !isSuccessModalOpen) {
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
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            1. Contact Details
          </h3>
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
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            2. Shipping Address
          </h3>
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

        {/* Payment details */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            3. Payment Details
          </h3>
          <Input
            label="CARD NUMBER"
            name="cardNumber"
            required
            maxLength={16}
            placeholder="•••• •••• •••• ••••"
            value={formData.cardNumber}
            onChange={handleChange}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="EXPIRY DATE"
              name="expiry"
              placeholder="MM/YY"
              required
              value={formData.expiry}
              onChange={handleChange}
            />
            <Input
              label="CVV"
              name="cvv"
              maxLength={4}
              placeholder="•••"
              required
              value={formData.cvv}
              onChange={handleChange}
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

      {/* Order Confirmation Modal */}
      <Modal isOpen={isSuccessModalOpen} onClose={handleFinish} title="ORDER CONFIRMED">
        <div className="text-center space-y-4 py-4">
          <div className="flex justify-center text-emerald-600">
            <CheckCircle2 size={48} />
          </div>
          <h3 className="text-base font-medium tracking-tight text-zinc-900 dark:text-zinc-50">
            THANK YOU FOR YOUR ORDER
          </h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Order Reference: <span className="font-semibold text-zinc-900 dark:text-zinc-100">{completedOrderNumber}</span>. A confirmation email has been sent to your address.
          </p>
          <Button variant="primary" onClick={handleFinish} className="w-full mt-4">
            BACK TO STOREFRONT
          </Button>
        </div>
      </Modal>
    </>
  );
}