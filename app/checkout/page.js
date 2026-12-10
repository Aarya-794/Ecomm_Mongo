"use client";

import Image from "next/image";
import Link from "next/link";
import { Banknote, CreditCard, PackageCheck, Smartphone } from "lucide-react";
import { useState } from "react";
import { useCart } from "../cart-provider";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function CheckoutPage() {
  const { items, itemCount, subtotal, isReady, setQuantity, removeFromCart, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  if (!isReady) {
    return (
      <main className="min-h-[70vh] bg-stone-50 px-5 py-16 text-stone-900 sm:px-8 sm:py-24">
        <p className="mx-auto max-w-3xl text-sm text-stone-500" role="status">
          Loading your checkout...
        </p>
      </main>
    );
  }

  if (placedOrder) {
    return (
      <main className="min-h-[70vh] bg-stone-50 px-5 py-16 text-stone-900 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl border-y border-stone-300 py-12 sm:py-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            Order placed
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Thank you for your order.
          </h1>
          <p className="mt-4 text-stone-600">
            Your order number is <span className="font-semibold text-stone-900">{placedOrder.orderNumber}</span>.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex border-b border-emerald-800 pb-1 text-sm font-semibold text-emerald-900 hover:text-orange-800"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-[70vh] bg-stone-50 px-5 py-16 text-stone-900 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl border-y border-stone-300 py-12 sm:py-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            Your bag
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Nothing here just yet.
          </h1>
          <p className="mt-3 max-w-md text-stone-600">
            Take a look around and add something you love.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex border-b border-emerald-800 pb-1 text-sm font-semibold text-emerald-900 hover:text-orange-800"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-9 border-b border-stone-300 pb-6 sm:mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            Checkout
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Checkout <span className="text-stone-400">({itemCount})</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <form
            className="space-y-10"
            onSubmit={async (event) => {
              event.preventDefault();
              setIsSubmitting(true);
              setSubmitError("");

              const formData = new FormData(event.currentTarget);
              const customer = Object.fromEntries(
                ["fullName", "email", "phone", "address", "city", "state", "postalCode"].map(
                  (field) => [field, formData.get(field)],
                ),
              );

              try {
                const response = await fetch("/api/orders", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    customer,
                    deliveryInstructions: formData.get("deliveryInstructions"),
                    paymentMethod: formData.get("payment"),
                    items: items.map(({ product, quantity }) => ({
                      productId: product._id,
                      quantity,
                    })),
                  }),
                });
                const data = await response.json();

                if (!response.ok) {
                  throw new Error(data.error || "Unable to place your order.");
                }

                setPlacedOrder(data.order);
                clearCart();
                window.alert(`Thank you for your order! Your order number is ${data.order.orderNumber}.`);
              } catch (error) {
                console.error("Order submission failed:", error);
                setSubmitError(error.message || "Unable to place your order. Please try again.");
              } finally {
                setIsSubmitting(false);
              }
            }}
          >
            <section aria-labelledby="delivery-heading">
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <h2 id="delivery-heading" className="text-xl font-semibold">
                  Delivery details
                </h2>
                <span className="text-xs text-stone-500">India</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium sm:col-span-2">
                  Full name
                  <input
                    name="fullName"
                    autoComplete="name"
                    required
                    className="mt-2 block w-full rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none focus:border-emerald-800"
                  />
                </label>
                <label className="text-sm font-medium">
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="mt-2 block w-full rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none focus:border-emerald-800"
                  />
                </label>
                <label className="text-sm font-medium">
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    className="mt-2 block w-full rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none focus:border-emerald-800"
                  />
                </label>
                <label className="text-sm font-medium sm:col-span-2">
                  Street address
                  <input
                    name="address"
                    autoComplete="street-address"
                    required
                    className="mt-2 block w-full rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none focus:border-emerald-800"
                  />
                </label>
                <label className="text-sm font-medium">
                  City
                  <input
                    name="city"
                    autoComplete="address-level2"
                    required
                    className="mt-2 block w-full rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none focus:border-emerald-800"
                  />
                </label>
                <label className="text-sm font-medium">
                  State
                  <input
                    name="state"
                    autoComplete="address-level1"
                    required
                    className="mt-2 block w-full rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none focus:border-emerald-800"
                  />
                </label>
                <label className="text-sm font-medium sm:max-w-56">
                  PIN code
                  <input
                    name="postalCode"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    required
                    className="mt-2 block w-full rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none focus:border-emerald-800"
                  />
                </label>
                <label className="text-sm font-medium sm:col-span-2">
                  Delivery instructions <span className="font-normal text-stone-500">(optional)</span>
                  <textarea
                    name="deliveryInstructions"
                    rows={3}
                    maxLength={500}
                    placeholder="Gate code, landmark, or a good time to deliver"
                    className="mt-2 block w-full resize-y rounded-sm border border-stone-300 bg-white px-3 py-3 font-normal outline-none placeholder:text-stone-400 focus:border-emerald-800"
                  />
                </label>
              </div>
            </section>

            <section aria-labelledby="payment-heading" className="border-t border-stone-200 pt-8">
              <h2 id="payment-heading" className="flex items-center gap-2 text-xl font-semibold">
                <Banknote aria-hidden="true" size={20} strokeWidth={1.8} />
                Payment method
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <label className="flex cursor-pointer items-start gap-3 border border-emerald-900 bg-white p-4">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    defaultChecked
                    className="mt-1 accent-emerald-800"
                  />
                  <span>
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <Banknote aria-hidden="true" size={16} /> Cash on delivery
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-stone-500">Pay when it arrives</span>
                  </span>
                </label>
                <div aria-disabled="true" className="border border-stone-200 bg-stone-100 p-4 text-stone-400">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Smartphone aria-hidden="true" size={16} /> UPI
                  </span>
                  <span className="mt-1 block text-xs">Coming soon</span>
                </div>
                <div aria-disabled="true" className="border border-stone-200 bg-stone-100 p-4 text-stone-400">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <CreditCard aria-hidden="true" size={16} /> Cards
                  </span>
                  <span className="mt-1 block text-xs">Coming soon</span>
                </div>
              </div>
              <p className="mt-3 text-xs text-stone-500">
                Online payments will be available once a payment provider is connected.
              </p>
            </section>

            {submitError && (
              <p role="alert" className="border-l-2 border-red-700 pl-4 text-sm leading-6 text-red-800">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-900 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:min-w-64"
            >
              {isSubmitting ? "Placing order..." : "Place order"}
            </button>
          </form>

          <aside aria-labelledby="summary-heading" className="border-t border-stone-300 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h2 id="summary-heading" className="mb-6 flex items-center gap-2 text-xl font-semibold">
              <PackageCheck aria-hidden="true" size={20} strokeWidth={1.8} />
              Order summary
            </h2>
            <ul className="divide-y divide-stone-200">
              {items.map(({ product, quantity }) => (
                <li key={product._id} className="flex gap-4 py-5 first:pt-0">
                  <div className="relative size-20 shrink-0 overflow-hidden bg-stone-200">
                    {product.image && (
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        unoptimized
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3">
                      <h3 className="line-clamp-2 text-sm font-semibold">
                        {product.title}
                      </h3>
                      <span className="shrink-0 text-sm">
                        {priceFormatter.format((product.price || 0) * quantity)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-500">{product.category}</p>
                    <div className="mt-3 flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        aria-label={`Remove one ${product.title}`}
                        onClick={() => setQuantity(product._id, quantity - 1)}
                        className="grid size-7 place-items-center border border-stone-300 hover:border-stone-900"
                      >
                        -
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Add one ${product.title}`}
                        onClick={() => setQuantity(product._id, quantity + 1)}
                        className="grid size-7 place-items-center border border-stone-300 hover:border-stone-900"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product._id)}
                        className="ml-1 text-stone-500 underline underline-offset-2 hover:text-stone-900"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-3 border-t border-stone-300 pt-5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>{priceFormatter.format(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Delivery</span>
                <span>Confirmed after review</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-4 text-base font-semibold">
                <span>Total</span>
                <span>{priceFormatter.format(subtotal)}</span>
              </div>
            </div>
            <Link href="/" className="mt-6 inline-block text-sm text-emerald-900 underline underline-offset-4">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}