import Image from "next/image";
import Link from "next/link";
import mongoose from "mongoose";
import { notFound } from "next/navigation";
import AddToBagButton from "@/app/add-to-bag-button";
import connectDb from "@/lib/db";
import Products from "@/models/Product";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default async function ProductPage({ params }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    notFound();
  }

  let product = null;
  try {
    await connectDb();
    const databaseProduct = await Products.findById(id).lean();
    if (databaseProduct) {
      product = {
        _id: String(databaseProduct._id),
        title: databaseProduct.title ?? "",
        description: databaseProduct.description ?? "",
        price: typeof databaseProduct.price === "number" ? databaseProduct.price : null,
        category: databaseProduct.category ?? "",
        image: databaseProduct.image ?? "",
      };
    }
  } catch (error) {
    console.error("Error loading product:", error);
  }

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-stone-500">
          <Link href="/" className="hover:text-emerald-900">Shop</Link>
          <span className="px-2">/</span>
          <span className="text-stone-800">{product.title}</span>
        </nav>

        <div className="grid gap-9 md:grid-cols-2 md:items-start md:gap-14">
          <div className="relative aspect-4/5 overflow-hidden bg-stone-200">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.title || "Product image"}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-stone-500">
                No image available
              </div>
            )}
          </div>

          <section className="py-1 md:py-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
              {product.category || "From the collection"}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {product.title || "Untitled product"}
            </h1>
            <p className="mt-5 text-xl font-medium">
              {typeof product.price === "number"
                ? priceFormatter.format(product.price)
                : "Price unavailable"}
            </p>
            <div className="my-7 border-t border-stone-300" />
            <h2 className="text-sm font-semibold">About this piece</h2>
            <p className="mt-3 max-w-prose text-sm leading-7 text-stone-600">
              {product.description || "A considered find for everyday living."}
            </p>
            <AddToBagButton
              product={product}
              className="mt-8 w-full bg-emerald-900 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:max-w-sm"
            />
            <p className="mt-4 text-xs leading-5 text-stone-500">
              Everyday essentials, thoughtfully gathered.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}