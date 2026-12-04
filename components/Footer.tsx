import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-400 sm:flex-row">
        <div>
          <span className="font-semibold text-slate-200">TechStore</span> —
          Modern technology marketplace with community product reviews.
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/" className="transition-colors hover:text-blue-400">
            Home
          </Link>
          <Link
            href="/products"
            className="transition-colors hover:text-blue-400"
          >
            Products
          </Link>
          <Link href="/about" className="transition-colors hover:text-blue-400">
            About
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-blue-400"
          >
            Contact
          </Link>
        </div>

        <p className="text-slate-500">TechStore — All rights reserved.</p>
      </div>
    </footer>
  );
}
