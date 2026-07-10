import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/products";

export function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Shop by Category</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Find your fit</h2>
        </div>
        <Link to="/collections" className="hidden text-sm font-medium text-foreground/70 underline-offset-4 hover:underline sm:inline">
          View all →
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        {categories.map((c) => (
          <Link
            key={c.name}
            to="/shop"
            className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary shadow-soft"
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              width={1200}
              height={1200}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
              <h3 className="font-display text-lg font-semibold sm:text-xl">{c.name}</h3>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
