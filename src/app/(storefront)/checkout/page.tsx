import { CheckoutForm } from "@/components/features/checkout/checkout-form";
import { OrderSummary } from "@/components/features/checkout/order-summary";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-2xl font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100 border-b border-zinc-100 dark:border-zinc-800 pb-6">
        CHECKOUT
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <CheckoutForm />
        </div>
        <div className="lg:col-span-5">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}