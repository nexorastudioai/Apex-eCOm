import { products } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function FeaturedCollection() {
  return (
    <section id="collection" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Featured Collection</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Six Flagship Silhouettes</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Every pair engineered end-to-end. Chosen for the details that matter.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
