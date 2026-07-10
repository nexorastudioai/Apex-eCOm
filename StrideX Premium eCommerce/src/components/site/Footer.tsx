import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const cols = [
  {
    title: "Shop",
    links: [
      { label: "All Shoes", to: "/shop" },
      { label: "Collections", to: "/collections" },
      { label: "New Arrivals", to: "/shop" },
      { label: "Best Sellers", to: "/shop" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", to: "/contact" },
      { label: "FAQs", to: "/faqs" },
      { label: "Size Guide", to: "/faqs" },
      { label: "Track Order", to: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Privacy Policy", to: "/about" },
      { label: "Refund Policy", to: "/about" },
      { label: "Terms", to: "/about" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary-foreground text-primary font-display text-lg font-bold">S</span>
              <span className="font-display text-xl font-bold">StrideX</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
              Move Beyond Limits. Premium footwear engineered for performance, crafted for the everyday.
            </p>
            <form className="mt-6 flex max-w-sm gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email for newsletter"
                className="w-full rounded-full border border-primary-foreground/20 bg-transparent px-4 py-2.5 text-sm placeholder:text-primary-foreground/50 focus:border-accent focus:outline-none"
              />
              <button className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:brightness-110">
                Join
              </button>
            </form>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">{c.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-primary-foreground/10 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-primary-foreground/60">© {new Date().getFullYear()} StrideX. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/70">
            {["UPI", "GPay", "PhonePe", "Paytm", "Visa", "MasterCard", "Net Banking", "COD"].map((p) => (
              <span key={p} className="rounded-md border border-primary-foreground/15 px-2 py-1">{p}</span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {[
              { icon: Instagram, label: "Instagram" },
              { icon: Twitter, label: "Twitter" },
              { icon: Facebook, label: "Facebook" },
              { icon: Youtube, label: "YouTube" },
            ].map(({ icon: Icon, label }) => (
              <a key={label} href="#" aria-label={label} className="rounded-full border border-primary-foreground/20 p-2 transition-colors hover:border-accent hover:text-accent">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
