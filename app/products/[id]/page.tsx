import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LikeButton from "@/components/LikeButton";
import ProductComments from "@/components/ProductComments";
import { getProductById, initialComments, products } from "@/lib/products";

export async function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    return {
      title: "Product Not Found — TechStore",
    };
  }

  return {
    title: `${product.name} — TechStore`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    notFound();
  }

  const defaultComments = initialComments[product.id] ?? [];

  return (
    <div>
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-400"
      >
        <Link href="/" className="transition-colors hover:text-blue-400">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/products"
          className="transition-colors hover:text-blue-400"
        >
          Products
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-200">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 lg:grid-cols-2">
        <div className="relative flex min-h-72 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-800/80 text-8xl">
          <span role="img" aria-label={product.name}>
            {product.icon}
          </span>
          {product.badge && (
            <span className="absolute top-4 right-4 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300 ring-1 ring-blue-500/30">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-blue-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
                {product.category}
              </span>
              <span
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  product.inStock
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 text-3xl font-bold text-blue-400">
              ${product.price.toLocaleString("en-US")}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {product.description}
            </p>

            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Key Specifications
              </h2>
              <ul className="mt-3 space-y-2">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <span className="mt-0.5 text-blue-400" aria-hidden="true">
                      ✓
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-6">
            <LikeButton productId={product.id} />
            <Link
              href="/products"
              className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>

      <ProductComments
        productId={product.id}
        productName={product.name}
        defaultComments={defaultComments}
      />
    </div>
  );
}
