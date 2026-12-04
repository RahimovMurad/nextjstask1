import Link from "next/link";

export default function ProductNotFound() {
  return (
    <section className="mx-auto max-w-lg rounded-3xl border border-slate-800 bg-slate-900/80 p-10 text-center">
      <div className="text-5xl" aria-hidden="true">
        🔍
      </div>
      <h1 className="mt-4 text-3xl font-bold text-white">Product Not Found</h1>
      <p className="mt-2 text-sm text-slate-400">
        The product you are looking for does not exist or may have been removed
        from our catalog.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
      >
        ← Back to Products
      </Link>
    </section>
  );
}
