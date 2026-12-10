"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../cart-provider";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default function CartPage() {
  const { items, itemCount, subtotal, isReady, setQuantity, removeFromCart } = useCart();

  if (!isReady) {
    return (
      <main className="min-h-[70vh] bg-stone-50 px-5 py-16 text-stone-900 sm:px-8 sm:py-24">
        <p className="mx-auto max-w-3xl text-sm text-stone-500" role="status">
          Loading your bag...
        </p>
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
            Your bag
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Shopping bag <span className="text-stone-400">({itemCount})</span>
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <ul className="divide-y divide-stone-200 border-y border-stone-200">
            {items.map(({ product, quantity }) => (
              <li key={product._id} className="flex gap-4 py-5 sm:gap-6">
                <Link
                  href={`/products/${encodeURIComponent(product._id)}`}
                  className="relative size-24 shrink-0 overflow-hidden bg-stone-200 sm:size-32"
                >
                  {product.image && (
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      unoptimized
                      sizes="128px"
                      className="object-cover"
                    />
                  )}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:gap-6">
                  <div className="min-w-0">
                    <Link
                      href={`/products/${encodeURIComponent(product._id)}`}
                      className="font-semibold hover:text-emerald-900"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-sm text-stone-500">{product.category}</p>
                    <div className="mt-4 flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        aria-label={`Remove one ${product.title}`}
                        onClick={() => setQuantity(product._id, quantity - 1)}
                        className="grid size-8 place-items-center border border-stone-300 hover:border-stone-900"
                      >
                        -
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Add one ${product.title}`}
                        onClick={() => setQuantity(product._id, quantity + 1)}
                        className="grid size-8 place-items-center border border-stone-300 hover:border-stone-900"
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
                  <p className="shrink-0 text-sm font-semibold">
                    {priceFormatter.format((product.price || 0) * quantity)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <aside aria-labelledby="cart-summary-heading" className="border-t border-stone-300 pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h2 id="cart-summary-heading" className="mb-5 text-xl font-semibold">
              Summary
            </h2>
            <div className="space-y-4 border-y border-stone-200 py-5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>{priceFormatter.format(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between pt-1 text-base font-semibold">
                <span>Estimated total</span>
                <span>{priceFormatter.format(subtotal)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="mt-6 block bg-emerald-900 px-5 py-4 text-center text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Continue to checkout
            </Link>
            <Link
              href="/"
              className="mt-5 inline-block text-sm text-emerald-900 underline underline-offset-4"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}