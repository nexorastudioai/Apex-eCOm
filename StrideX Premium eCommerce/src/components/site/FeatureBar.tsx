import { Truck, RotateCcw, ShieldCheck, Award, Headphones } from "lucide-react";

const items = [
  { icon: Truck, label: "Free Shipping", sub: "On orders over ₹3,000" },
  { icon: RotateCcw, label: "30-Day Returns", sub: "Easy no-questions returns" },
  { icon: ShieldCheck, label: "Secure Checkout", sub: "256-bit SSL encryption" },
  { icon: Award, label: "Premium Quality", sub: "Crafted materials" },
  { icon: Headphones, label: "24/7 Support", sub: "We're always here" },
];

export function FeatureBar() {
  return (
    <section aria-label="Store benefits" className="border-y border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6 md:grid-cols-5 lg:px-8">
        {items.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-background text-accent shadow-soft">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{label}</p>
              <p className="truncate text-xs text-muted-foreground">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
