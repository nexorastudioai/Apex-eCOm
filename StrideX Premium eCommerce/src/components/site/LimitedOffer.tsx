import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const target = new Date();
  target.setHours(23, 59, 59, 0);
  target.setDate(target.getDate() + 4);
  const diff = Math.max(0, target.getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
}

export function LimitedOffer() {
  const t = useCountdown();
  const Cell = ({ n, l }: { n: number; l: string }) => (
    <div className="flex min-w-16 flex-col items-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 backdrop-blur">
      <span className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">{String(n).padStart(2, "0")}</span>
      <span className="text-[10px] uppercase tracking-widest text-white/60">{l}</span>
    </div>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-primary p-8 shadow-elegant sm:p-12">
        <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />
        <div aria-hidden className="absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Limited time</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-primary-foreground sm:text-5xl">
              Summer Sale.<br /> Up to <span className="text-accent">40% OFF</span>
            </h2>
            <p className="mt-3 max-w-md text-primary-foreground/70">
              Save on our flagship silhouettes. New markdowns added weekly.
            </p>
            <Button asChild size="lg" className="mt-6 rounded-full bg-accent px-6 text-accent-foreground hover:brightness-110">
              <Link to="/shop">Shop the Sale <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="flex flex-wrap justify-start gap-3 lg:justify-end">
            <Cell n={t.d} l="Days" />
            <Cell n={t.h} l="Hours" />
            <Cell n={t.m} l="Mins" />
            <Cell n={t.s} l="Secs" />
          </div>
        </div>
      </div>
    </section>
  );
}
