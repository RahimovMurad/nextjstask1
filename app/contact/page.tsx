import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — TechStore",
  description:
    "Get in touch with TechStore for product advice, order inquiries, and technical support.",
};

const contactInfo = [
  {
    icon: "📍",
    label: "Store Address",
    value: "28 May Street, Tech Plaza, Baku",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "support@techstore.az",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "+994 12 555 01 99",
  },
  {
    icon: "🕒",
    label: "Working Hours",
    value: "Mon – Sat: 09:00 – 20:00",
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-8">
      <div>
        <span className="inline-block rounded-full bg-blue-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
          Get in Touch
        </span>
        <h1 className="mt-3 text-4xl font-bold text-white">Contact Us</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Need help picking the right device or checking product availability?
          Reach out via our contact details or send a message directly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {contactInfo.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-800/60 p-5"
            >
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-700/70 text-xl"
              >
                {item.icon}
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-medium text-white">
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
