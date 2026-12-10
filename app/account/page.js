import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PackageCheck } from "lucide-react";
import connectDb from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Orders from "@/models/Order";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const metadata = {
  title: "My account | Aangan",
};

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  let orders = [];
  try {
    await connectDb();
    const databaseOrders = await Orders.find({ user: user.id })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    orders = databaseOrders.map((order) => ({
      id: String(order._id),
      createdAt: order.createdAt.toISOString(),
      status: order.status,
      total: order.total,
      items: order.items.map((item) => ({
        productId: String(item.productId),
        title: item.title,
        image: item.image,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
      deliveryInstructions: order.deliveryInstructions || "",
    }));
  } catch (error) {
    console.error("Error loading account orders:", error);
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-10 border-b border-stone-300 pb-7">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            Your account
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Hello, {user.name}
          </h1>
          <p className="mt-2 text-sm text-stone-500">{user.email}</p>
        </div>

        <section aria-labelledby="orders-heading">
          <h2 id="orders-heading" className="mb-5 flex items-center gap-2 text-xl font-semibold">
            <PackageCheck aria-hidden="true" size={20} strokeWidth={1.8} />
            Your orders
          </h2>

          {orders.length === 0 ? (
            <div className="border-y border-stone-200 py-12">
              <p className="font-medium">No orders yet.</p>
              <p className="mt-2 text-sm text-stone-500">Your placed orders will appear here.</p>
              <Link href="/" className="mt-5 inline-block text-sm font-semibold text-emerald-900 underline underline-offset-4">
                Browse the collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-stone-200 border-y border-stone-200">
              {orders.map((order) => (
                <li key={order.id} className="py-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">Order #{order.id.slice(-8).toUpperCase()}</p>
                      <p className="mt-1 text-xs text-stone-500">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <span className="bg-emerald-100 px-2.5 py-1 text-xs font-semibold capitalize text-emerald-900">
                      {order.status}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {order.items.map((item) => (
                      <li key={item.productId} className="flex items-center gap-3">
                        <div className="relative size-12 shrink-0 overflow-hidden bg-stone-200">
                          {item.image && (
                            <Image src={item.image} alt={item.title} fill unoptimized sizes="48px" className="object-cover" />
                          )}
                        </div>
                        <span className="min-w-0 flex-1 truncate text-sm">{item.title}</span>
                        <span className="shrink-0 text-xs text-stone-500">Qty {item.quantity}</span>
                        <span className="shrink-0 text-sm font-medium">
                          {priceFormatter.format(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {order.deliveryInstructions && (
                    <p className="mt-4 text-xs text-stone-500">
                      Delivery note: {order.deliveryInstructions}
                    </p>
                  )}
                  <div className="mt-5 flex justify-between border-t border-stone-200 pt-4 text-sm">
                    <span className="text-stone-500">Cash on delivery</span>
                    <span className="font-semibold">{priceFormatter.format(order.total)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}