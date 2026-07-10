import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/products";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — StrideX" },
      { name: "description", content: "Explore StrideX collections — Running, Lifestyle, Training, Basketball, Football and Hiking." },
      { property: "og:title", content: "Collections — StrideX" },
      { property: "og:description", content: "Six curated categories, one premium standard." },
      { property: "og:url", content: "/collections" },
    ],
    links: [{ rel: "canonical", href: "/collections" }],
  }),
  component: Collections,
});

function Collections() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Collections</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Six Curated Categories</h1>
      </header>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.name}
            to="/shop"
            className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary shadow-soft"
          >
            <img src={c.image} alt={c.name} loading="lazy" width={1200} height={1200}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
              <div>
                <h2 className="font-display text-xl font-semibold">{c.name}</h2>
                <p className="text-xs text-white/70">Explore the range</p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-primary group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
