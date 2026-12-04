import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — TechStore",
  description:
    "Learn about TechStore's mission, curated hardware standards, and community-driven product reviews.",
};

const stats = [
  { value: "8+", label: "Curated Devices" },
  { value: "10K+", label: "Happy Customers" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "24/7", label: "Customer Support" },
];

const values = [
  {
    title: "Curated Quality Only",
    description:
      "We test and stock hardware that engineers, designers, and everyday creators genuinely rely on.",
  },
  {
    title: "Transparent Community Feedback",
    description:
      "Every product page welcomes honest comments and lets visitors score each review from 1 to 5 points so the best insights rise to the top.",
  },
  {
    title: "Long-Term Support",
    description:
      "From pre-purchase spec advice to post-purchase warranty care, our team stands behind every product we sell.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 sm:p-10">
        <span className="inline-block rounded-full bg-blue-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
          About TechStore
        </span>
        <h1 className="mt-4 text-4xl font-bold text-white">
          Built for People Who Care About Great Tech
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
          TechStore is a modern e-commerce platform built with Next.js and
          React. Instead of overwhelming shoppers with thousands of generic
          listings, we focus on flagship laptops, smartphones, audio gear, and
          desk essentials backed by transparent community comments and review
          scoring.
        </p>
      </section>

      <section
        aria-label="Key store metrics"
        className="grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6 text-center"
          >
            <div className="text-3xl font-bold text-blue-400">{stat.value}</div>
            <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Our Mission &amp; Values</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-800/50 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-white">
            Ready to explore our lineup?
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Browse our catalog or reach out to our specialists with any
            questions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Browse Products
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:text-white"
          >
            Contact Support
          </Link>
        </div>
      </section>
    </div>
  );
}
