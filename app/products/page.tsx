import type { Metadata } from "next";
import ProductsCatalog from "@/components/ProductsCatalog";
import { initialComments, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products — TechStore",
  description:
    "Browse laptops, smartphones, audio gear, tablets, monitors, and accessories on TechStore.",
};

export default function ProductsPage() {
  return (
    <section>
      <div className="mb-8">
        <span className="inline-block rounded-full bg-blue-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
          Catalog
        </span>
        <h1 className="mt-3 text-4xl font-bold text-white">Our Products</h1>
        <p className="mt-2 text-slate-400">
          Explore our latest technology products. Click any device to inspect
          full specifications, write comments, and score customer reviews.
        </p>
      </div>

      <ProductsCatalog products={products} initialComments={initialComments} />
    </section>
  );
}
