import connectDb from "@/lib/db";
import Products from "@/models/Product";
import ProductCatalog from "./product-catalog";

export default async function Home() {
  let products = [];
  let hasError = false;

  try {
    await connectDb();
    const databaseProducts = await Products.find({}).lean();
    products = databaseProducts.map((product) => ({
      _id: String(product._id),
      title: product.title ?? "",
      description: product.description ?? "",
      price: typeof product.price === "number" ? product.price : null,
      category: product.category ?? "",
      image: product.image ?? "",
    }));  
  } catch (error) {
    console.error("Error loading products:", error);
    hasError = true;
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section id="products" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8 flex flex-col gap-3 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Thoughtful finds for everyday India
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Shop the collection
            </h1>
          </div>
          <p className="text-sm text-stone-500">
            {hasError ? "Products unavailable" : `${products.length} products`}
          </p>
        </div>

        {hasError ? (
          <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
            We couldn&apos;t load the products. Please try again later.
          </div>
        ) : (
          <ProductCatalog products={products} />
        )}
      </section>
    </main>
  );
}
