import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { initialComments, products } from "@/lib/products";

const highlights = [
  {
    icon: "🚀",
    title: "Fast Delivery",
    description:
      "Same-day dispatch on in-stock laptops, phones, and accessories with tracked express shipping.",
  },
  {
    icon: "🛡️",
    title: "Official Warranty",
    description:
      "Every device includes full manufacturer coverage and dedicated TechStore diagnostic support.",
  },
  {
    icon: "⭐",
    title: "Community Reviews & Scores",
    description:
      "Read verified buyer comments on every product and score the most helpful reviews from 1 to 5 points.",
  },
];

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-16">
      <section className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-800/70 to-slate-900/90 px-6 py-16 text-center sm:px-12">
        <span className="inline-block rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300 ring-1 ring-blue-500/30">
          Next.js Full-Stack Store
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Discover the Future of Technology
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">
          Explore curated laptops, smartphones, audio gear, and desktop
          accessories—complete with real customer comments and community review
          scoring.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Explore Products
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-700 bg-slate-800 px-7 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <section aria-label="Store highlights" className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-800 bg-slate-800/50 p-6"
          >
            <div className="text-3xl" aria-hidden="true">
              {item.icon}
            </div>
            <h2 className="mt-4 text-lg font-semibold text-white">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {item.description}
            </p>
          </div>
        ))}
      </section>

      <section aria-labelledby="featured-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="text-3xl font-bold text-white">
              Featured Products
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Top-picked hardware ready to explore and review.
            </p>
          </div>

          <Link
            href="/products"
            className="text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
          >
            View All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => {
            const comments = initialComments[product.id] ?? [];
            const avg =
              comments.length > 0
                ? comments.reduce((sum, c) => sum + c.rating, 0) /
                  comments.length
                : 0;

            return (
              <ProductCard
                key={product.id}
                product={product}
                averageRating={avg}
                commentCount={comments.length}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
