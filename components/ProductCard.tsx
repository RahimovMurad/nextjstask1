import Link from "next/link";
import { Product } from "@/lib/products";
import LikeButton from "./LikeButton";

interface ProductCardProps {
  product: Product;
  averageRating?: number;
  commentCount?: number;
}

export default function ProductCard({
  product,
  averageRating,
  commentCount,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-slate-800/80 p-5 transition-all hover:border-blue-500/50 hover:bg-slate-800">
      <div>
        <Link
          href={`/products/${product.id}`}
          className="relative mb-5 flex h-36 items-center justify-center rounded-xl bg-slate-700/70 text-6xl transition-transform group-hover:scale-[1.02]"
        >
          <span role="img" aria-label={product.name}>
            {product.icon}
          </span>
          {product.badge && (
            <span className="absolute top-3 right-3 rounded-full bg-blue-500/20 px-2.5 py-0.5 text-xs font-medium text-blue-300 ring-1 ring-blue-500/30">
              {product.badge}
            </span>
          )}
        </Link>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            {product.category}
          </span>
          {!product.inStock && (
            <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-300">
              Out of stock
            </span>
          )}
        </div>

        <h2 className="mt-2 text-xl font-semibold text-white">
          <Link
            href={`/products/${product.id}`}
            className="transition-colors hover:text-blue-400"
          >
            {product.name}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-2 text-sm text-slate-400">
          {product.shortDescription}
        </p>

        {typeof commentCount === "number" && (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
            <span className="text-amber-400">
              ★ {averageRating && averageRating > 0 ? averageRating.toFixed(1) : "—"}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">
              {commentCount} {commentCount === 1 ? "comment" : "comments"}
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-700/70 pt-4">
        <strong className="text-xl font-bold text-white">
          ${product.price.toLocaleString("en-US")}
        </strong>

        <div className="flex items-center gap-2">
          <LikeButton productId={product.id} />
          <Link
            href={`/products/${product.id}`}
            className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500"
          >
            Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
