"use client";

import { useMemo, useState } from "react";
import {
  COMMENTS_STORAGE_KEY,
  Product,
  ProductComment,
  parseCommentsStore,
} from "@/lib/products";
import { useLocalStorageString } from "@/lib/storage";
import ProductCard from "./ProductCard";

interface ProductsCatalogProps {
  products: Product[];
  initialComments: Record<number, ProductComment[]>;
}

type SortOption = "featured" | "price-asc" | "price-desc" | "top-rated";

export default function ProductsCatalog({
  products,
  initialComments,
}: ProductsCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [rawComments] = useLocalStorageString(COMMENTS_STORAGE_KEY);

  const commentsByProduct = useMemo(
    () => parseCommentsStore(rawComments, initialComments),
    [rawComments, initialComments]
  );

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const statsByProduct = useMemo(() => {
    const stats = new Map<number, { averageRating: number; commentCount: number }>();
    for (const product of products) {
      const list = commentsByProduct[product.id] ?? [];
      const count = list.length;
      const avg =
        count > 0
          ? list.reduce((sum, item) => sum + item.rating, 0) / count
          : 0;
      stats.set(product.id, { averageRating: avg, commentCount: count });
    }
    return stats;
  }, [products, commentsByProduct]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "top-rated") {
      sorted.sort((a, b) => {
        const ratingA = statsByProduct.get(a.id)?.averageRating ?? 0;
        const ratingB = statsByProduct.get(b.id)?.averageRating ?? 0;
        return ratingB - ratingA;
      });
    }

    return sorted;
  }, [products, searchQuery, selectedCategory, sortBy, statsByProduct]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("featured");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search laptops, smartphones, audio..."
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="product-sort" className="text-xs text-slate-400">
              Sort:
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="top-rated">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-800/40 p-12 text-center">
          <p className="text-lg font-medium text-slate-200">
            No products match your search or selected category.
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Try clearing your filters to view all available devices.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const stat = statsByProduct.get(product.id);
            return (
              <ProductCard
                key={product.id}
                product={product}
                averageRating={stat?.averageRating}
                commentCount={stat?.commentCount}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
