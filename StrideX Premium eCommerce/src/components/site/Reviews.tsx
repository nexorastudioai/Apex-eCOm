import { useEffect, useState } from "react";
import { Star, BadgeCheck } from "lucide-react";

const reviews = [
  { name: "Aarav Mehta", avatar: "AM", role: "Runner · Mumbai", text: "Running Pro X changed my morning runs. Cushioning is unreal and they feel featherlight after 10K." },
  { name: "Sara Kapoor", avatar: "SK", role: "Designer · Bengaluru", text: "The Urban Street One is my daily go-to. Premium leather, timeless silhouette. Worth every rupee." },
  { name: "Rohan Iyer", avatar: "RI", role: "Trekker · Manali", text: "Took Mountain Trek boots up Hampta Pass. Zero blisters, full grip. Absolutely bulletproof." },
  { name: "Priya Singh", avatar: "PS", role: "Trainer · Delhi", text: "Power Training Max is a beast for lifting days. Stable, low-drop, and the fit is precise." },
];

export function Reviews() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Loved by thousands</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">4.9 average from 12,000+ reviews</h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r, idx) => (
          <figure
            key={r.name}
            className={`rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-500 ${
              idx === i ? "scale-[1.02] ring-2 ring-accent/30" : "opacity-90"
            }`}
          >
            <div className="flex text-accent">
              {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed text-foreground/80">
              “{r.text}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-semibold text-primary-foreground">{r.avatar}</span>
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-sm font-semibold">
                  {r.name} <BadgeCheck className="h-3.5 w-3.5 text-accent" />
                </p>
                <p className="truncate text-xs text-muted-foreground">{r.role} · Verified Buyer</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
