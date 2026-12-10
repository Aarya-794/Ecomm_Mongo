import Image from "next/image";
import Link from "next/link";
import connectDb from "@/lib/db";
import Products from "@/models/Product";

export default async function AboutPage() {
  let featuredProducts = [];

  try {
    await connectDb();
    const products = await Products.find({ image: { $ne: "" } })
      .sort({ _id: 1 })
      .limit(3)
      .select("title category image")
      .lean();
    featuredProducts = products.map((product) => ({
      _id: String(product._id),
      title: product.title ?? "",
      category: product.category ?? "",
      image: product.image ?? "",
    }));
  } catch (error) {
    console.error("Error loading About page imagery:", error);
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div className="max-w-xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            A little about us
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Everyday life, a little more considered.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-stone-600">
            Aangan brings useful finds for home, work, style, and play into one simple place. We believe the things we use every day can be thoughtful, practical, and a pleasure to keep around.
          </p>
          <p className="mt-4 max-w-lg text-base leading-7 text-stone-600">
            From small comforts to everyday essentials, our collection is made for the many different rhythms of life across India.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex border-b border-emerald-800 pb-1 text-sm font-semibold text-emerald-900 transition-colors hover:border-orange-700 hover:text-orange-800"
          >
            Explore the collection
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {featuredProducts.map((product, index) => (
            <figure
              key={product._id}
              className={`min-w-0 ${index === 0 ? "col-span-2" : ""}`}
            >
              <div className={`relative overflow-hidden bg-stone-200 ${index === 0 ? "aspect-video" : "aspect-square"}`}>
                <Image
                  src={product.image}
                  alt={product.title || "Aangan product"}
                  fill
                  unoptimized
                  sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "25vw"}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 flex justify-between gap-3 text-xs text-stone-600">
                <span className="truncate">{product.title}</span>
                <span className="shrink-0">{product.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-3 sm:px-8 sm:py-14">
          <div>
            <p className="text-sm font-semibold text-emerald-900">Useful by design</p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Things that earn their place in your everyday.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-emerald-900">Room for variety</p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              A considered mix for different homes, habits, and interests.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-emerald-900">Made for India</p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              A familiar, straightforward way to find what you need.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}