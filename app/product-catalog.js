"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductCatalog({ products }) {
  const [query, setQuery] = useState("");
  const [visibleProducts, setVisibleProducts] = useState(products);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const priceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  async function handleSearch(event) {
    event.preventDefault();
    const searchQuery = query.trim();

    if (!searchQuery) {
      setVisibleProducts(products);
      setSearchError("");
      return;
    }

    setIsSearching(true);
    setSearchError("");

    try {
      const response = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Product search failed.");
      }

      setVisibleProducts(Array.isArray(data.products) ? data.products : []);
    } catch (error) {
      console.error("Product search failed:", error);
      setSearchError("Search could not be completed. Please try again.");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <>
      <form
        className="mb-6 flex max-w-xl gap-3 sm:mb-10"
        onSubmit={handleSearch}
      >
        <label className="sr-only" htmlFor="product-search">
          Search products
        </label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products..."
          className="min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-500 focus:ring focus:ring-emerald-200"
        />
        <button
          type="submit"
          disabled={isSearching}
          className="cursor-pointer rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus:outline-none focus:ring focus:ring-emerald-200"
        >
          {isSearching ? "Searching..." : "Search"}
        </button>
      </form>

      {searchError && (
        <p role="alert" className="mb-4 text-sm text-red-700">
          {searchError}
        </p>
      )}

      <p className="mb-4 text-sm text-stone-500" aria-live="polite">
        {visibleProducts.length} products
      </p>

      {products.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-lg font-semibold">No products yet</h2>
          <p className="mt-2 text-sm text-stone-500">
            Products will appear here when they are available.
          </p>
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-lg font-semibold">No matching products</h2>
          <p className="mt-2 text-sm text-stone-500">
            Try another product name, category, or description.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product) => (
            <article key={product._id} className="group min-w-0 cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-stone-200">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title || "Product image"}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-stone-500">
                    No image available
                  </div>
                )}
              </div>
              <div className="flex items-start justify-between gap-4 pt-4">
                <div className="min-w-0">
                  <h2 className="truncate font-semibold">
                    {product.title || "Untitled product"}
                  </h2>
                  {product.category && (
                    <p className="mt-1 text-sm text-stone-500">
                      {product.category}
                    </p>
                  )}
                </div>
                <p className="shrink-0 text-sm font-semibold">
                  {typeof product.price === "number"
                    ? priceFormatter.format(product.price)
                    : "Price unavailable"}
                </p>
              </div>
              {product.description && (
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                  {product.description}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}