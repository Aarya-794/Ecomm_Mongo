"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  BriefcaseBusiness,
  CookingPot,
  Dumbbell,
  Grid2X2,
  Laptop,
  Leaf,
  Search,
  Shirt,
  Shapes,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import AddToBagButton from "./add-to-bag-button";

const categoryIcons = {
  Electronics: Laptop,
  "Home & Kitchen": CookingPot,
  Clothing: Shirt,
  Footwear: Shapes,
  Accessories: BriefcaseBusiness,
  Sports: Dumbbell,
  Books: BookOpen,
  Beauty: Sparkles,
  "Home & Garden": Leaf,
};

export default function ProductCatalog({ products }) {
  const [query, setQuery] = useState("");
  const [visibleProducts, setVisibleProducts] = useState(products);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(24);
  const priceFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  });
  const categories = [...new Set(products.map((product) => product.category).filter(Boolean))].sort();
  const categoryProducts = visibleProducts.filter(
    (product) => selectedCategory === "all" || product.category === selectedCategory,
  );
  const sortedProducts = [...categoryProducts].sort((first, second) => {
    if (sortBy === "price-low") return (first.price ?? Infinity) - (second.price ?? Infinity);
    if (sortBy === "price-high") return (second.price ?? -Infinity) - (first.price ?? -Infinity);
    if (sortBy === "name") return (first.title || "").localeCompare(second.title || "");
    return 0;
  });
  const displayedProducts = sortedProducts.slice(0, visibleCount);

  async function handleSearch(event) {
    event.preventDefault();
    const searchQuery = query.trim();

    if (!searchQuery) {
      setVisibleProducts(products);
      setVisibleCount(24);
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
      setVisibleCount(24);
    } catch (error) {
      console.error("Product search failed:", error);
      setSearchError("Search could not be completed. Please try again.");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <>
      <div className="mb-5 flex gap-2 overflow-x-auto border-b border-stone-200 pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          aria-pressed={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={`inline-flex shrink-0 items-center gap-2 px-3 py-2 text-sm transition-colors ${selectedCategory === "all" ? "bg-emerald-950 text-white" : "bg-white text-stone-600 hover:bg-stone-100"}`}
        >
          <Grid2X2 aria-hidden="true" size={15} />
          All finds
        </button>
        {categories.map((category) => {
          const CategoryIcon = categoryIcons[category] || Shapes;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex shrink-0 items-center gap-2 px-3 py-2 text-sm transition-colors ${selectedCategory === category ? "bg-emerald-950 text-white" : "bg-white text-stone-600 hover:bg-stone-100"}`}
            >
              <CategoryIcon aria-hidden="true" size={15} strokeWidth={1.8} />
              {category}
            </button>
          );
        })}
      </div>

      <div className="mb-7 grid gap-3 border-y border-stone-200 bg-white p-3 sm:grid-cols-[minmax(0,1fr)_200px_200px] sm:items-center">
        <form className="flex min-w-0 gap-2" onSubmit={handleSearch}>
          <label className="sr-only" htmlFor="product-search">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, categories, and more"
            className="min-w-0 flex-1 border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-emerald-800 focus:bg-white"
          />
          <button
            type="submit"
            disabled={isSearching}
            aria-label={isSearching ? "Searching products" : "Search products"}
            className="inline-flex min-w-24 items-center justify-center gap-2 bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
          >
            <Search aria-hidden="true" size={16} />
            <span>{isSearching ? "Searching" : "Search"}</span>
          </button>
        </form>

        <label className="flex items-center justify-between gap-3 text-sm text-stone-600 sm:block">
          <span className="flex items-center gap-2 sm:sr-only">
            <Shapes aria-hidden="true" size={15} /> Category
          </span>
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-800 outline-none focus:border-emerald-800"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label className="flex items-center justify-between gap-3 text-sm text-stone-600 sm:block">
          <span className="flex items-center gap-2 sm:sr-only">
            <SlidersHorizontal aria-hidden="true" size={15} /> Sort by
          </span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-800 outline-none focus:border-emerald-800"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>

      {searchError && (
        <p role="alert" className="mb-4 text-sm text-red-700">
          {searchError}
        </p>
      )}

      <div className="mb-4 flex items-center justify-between text-sm text-stone-500" aria-live="polite">
        <span className="inline-flex items-center gap-2">
          <Grid2X2 aria-hidden="true" size={15} />
          Showing {displayedProducts.length} of {sortedProducts.length} finds
        </span>
        <span className="hidden sm:inline">Prices in INR</span>
      </div>

      {products.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-lg font-semibold">No products yet</h2>
          <p className="mt-2 text-sm text-stone-500">
            Products will appear here when they are available.
          </p>
        </div>
      ) : sortedProducts.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-lg font-semibold">No matching products</h2>
          <p className="mt-2 text-sm text-stone-500">Try another search or category.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedProducts.map((product) => (
            <article key={product._id} className="group min-w-0 overflow-hidden border border-stone-200 bg-white transition-shadow hover:shadow-md">
              <Link href={`/products/${encodeURIComponent(product._id)}`} className="block">
                <div className="relative aspect-4/5 overflow-hidden bg-stone-200">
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
                <div className="flex items-start justify-between gap-4 px-4 pt-4">
                  <div className="min-w-0">
                    <h2 className="line-clamp-2 min-h-10 font-semibold transition-colors group-hover:text-emerald-900">
                      {product.title || "Untitled product"}
                    </h2>
                    {product.category && (
                      <p className="mt-1 text-xs uppercase tracking-wide text-stone-500">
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
                  <p className="mx-4 mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                    {product.description}
                  </p>
                )}
              </Link>
              <AddToBagButton
                product={product}
                className="mx-4 mb-4 mt-4 w-[calc(100%-2rem)] border border-emerald-900 px-3 py-2.5 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-950 hover:text-white"
              />
            </article>
          ))}
          </div>
          {displayedProducts.length < sortedProducts.length && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + 24)}
                className="border border-stone-400 px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-emerald-900 hover:text-emerald-900"
              >
                Load more products
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}