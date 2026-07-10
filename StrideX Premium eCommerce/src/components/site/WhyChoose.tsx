import { Gem, Feather, Zap, Truck, ShieldCheck, RotateCcw } from "lucide-react";

const features = [
  { icon: Gem, title: "Premium Materials", desc: "Engineered mesh, full-grain leather and Vibram outsoles built to last." },
  { icon: Zap, title: "Comfort Technology", desc: "Adaptive-foam midsoles and anatomical footbeds for all-day energy." },
  { icon: Feather, title: "Lightweight", desc: "Every silhouette tuned for a barely-there, ready-to-move feel." },
  { icon: Truck, title: "Fast Delivery", desc: "Dispatch within 24 hours across India. Express options available." },
  { icon: ShieldCheck, title: "Secure Payments", desc: "SSL-encrypted checkout with UPI, cards, wallets & COD." },
  { icon: RotateCcw, title: "Easy Returns", desc: "30 days to try. Not a fit? Send them back, on us." },
];

export function WhyChoose() {
  return (
    <section id="why" className="bg-secondary/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Why StrideX</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Built for the long run</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="hover-lift rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
