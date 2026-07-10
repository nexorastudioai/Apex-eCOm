import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Shoes — StrideX" },
      { name: "description", content: "Shop the full StrideX collection — six flagship silhouettes for running, lifestyle, training, basketball, football and hiking." },
      { property: "og:title", content: "Shop All Shoes — StrideX" },
      { property: "og:description", content: "Six flagship silhouettes. Premium footwear engineered for performance." },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

function Shop() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Shop</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">All Shoes</h1>
        <p className="mt-3 text-muted-foreground">
          Every silhouette in the StrideX line. Free shipping on orders over ₹3,000.
        </p>
      </header>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
