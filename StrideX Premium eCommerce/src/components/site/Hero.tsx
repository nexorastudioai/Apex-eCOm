import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroProducts, inr } from "@/lib/products";

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % heroProducts.length), 4500);
    return () => clearInterval(t);
  }, []);

  const p = heroProducts[i];
  const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/60 via-background to-background">
      {/* soft animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:py-24">
        <div className="lg:col-span-6 lg:pt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            New Season 2026 · Free Shipping over ₹3,000
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Move Beyond<br />
            <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              Limits.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            Premium footwear engineered for performance. Crafted for the everyday. Six flagship silhouettes, zero compromise.
          </p>

          {/* Rotating slide info */}
          <div key={p.id} className="mt-8 animate-fade-in rounded-2xl border border-border/70 bg-background/60 p-5 backdrop-blur shadow-soft">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">-{discount}%</span>
              {p.bestSeller && <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">Best Seller</span>}
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{p.category}</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{p.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
            <p className="mt-3 text-sm">
              Starting at <span className="font-display text-xl font-bold text-foreground">{inr(p.price)}</span>
              <span className="ml-2 text-muted-foreground line-through">{inr(p.originalPrice)}</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90">
                <Link to="/shop">Shop Now <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <Link to="/collections">View Collection</Link>
              </Button>
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            {heroProducts.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-primary" : "w-4 bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-xl">
            <div aria-hidden className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/25 via-transparent to-primary/10 blur-2xl" />
            <div className="absolute inset-6 rounded-full border border-border/60 bg-background/40 backdrop-blur-sm" />
            <img
              key={p.id + "-img"}
              src={p.image}
              alt={p.name}
              width={1200}
              height={1200}
              fetchPriority="high"
              className="relative z-10 h-full w-full animate-fade-in object-contain animate-float"
              style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.25))" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
