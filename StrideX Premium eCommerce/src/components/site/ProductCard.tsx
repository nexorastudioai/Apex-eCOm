import { useState } from "react";
import { Heart, Star, Eye, ShoppingBag, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { inr, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart-store";
import { toast } from "sonner";
import { CheckoutDialog } from "./CheckoutDialog";

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const [size, setSize] = useState(product.sizes[2]);
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  const [wish, setWish] = useState(false);
  const [quick, setQuick] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAdd = (open = true) => {
    cart.add(product, { size, color, quantity: qty, openDrawer: open });
    if (!open) toast.success(`${product.name} added to cart`);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={`${product.name} — ${product.category}`}
          loading="lazy"
          width={1200}
          height={1200}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">{product.badge}</span>}
          {product.bestSeller && <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">Best Seller</span>}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => { setWish((v) => !v); toast(wish ? "Removed from wishlist" : "Added to wishlist"); }}
            aria-label="Wishlist"
            aria-pressed={wish}
            className="grid h-9 w-9 place-items-center rounded-full bg-background/90 shadow-soft backdrop-blur hover:bg-background"
          >
            <Heart className={`h-4 w-4 ${wish ? "fill-accent text-accent" : ""}`} />
          </button>
          <button
            onClick={() => setQuick(true)}
            aria-label="Quick view"
            className="grid h-9 w-9 place-items-center rounded-full bg-background/90 shadow-soft backdrop-blur hover:bg-background"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.category}</p>
          <h3 className="mt-0.5 font-display text-lg font-semibold">{product.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.description}</p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <div className="flex text-accent" aria-label={`Rated ${product.rating} out of 5`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className={`h-3.5 w-3.5 ${i < Math.round(product.rating) ? "fill-current" : ""}`} />
            ))}
          </div>
          <span className="font-medium">{product.rating}</span>
          <span className="text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold tabular-nums">{inr(product.price)}</span>
          <span className="text-sm text-muted-foreground line-through tabular-nums">{inr(product.originalPrice)}</span>
          <span className="ml-auto text-xs font-semibold text-accent">-{discount}%</span>
        </div>

        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Size</p>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground/40"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Color</p>
            <div className="flex gap-1.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  aria-pressed={color === c.name}
                  className={`grid h-6 w-6 place-items-center rounded-full ring-offset-2 transition-all ${
                    color === c.name ? "ring-2 ring-accent" : "ring-1 ring-border"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {color === c.name && <Check className="h-3 w-3 text-white mix-blend-difference" />}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Qty</p>
            <div className="flex items-center rounded-full border">
              <button aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary">−</button>
              <span className="w-6 text-center text-sm tabular-nums">{qty}</span>
              <button aria-label="Increase" onClick={() => setQty((q) => q + 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary">+</button>
            </div>
          </div>
        </div>

        <div className="mt-2 flex gap-2">
          <Button onClick={() => handleAdd(false)} variant="outline" className="flex-1 rounded-full">
            <ShoppingBag className="mr-1 h-4 w-4" /> Add
          </Button>
          <Button onClick={() => setBuyOpen(true)} className="flex-1 rounded-full bg-accent text-accent-foreground hover:brightness-110">
            Buy Now
          </Button>
        </div>
      </div>

      <Dialog open={quick} onOpenChange={setQuick}>
        <DialogContent className="sm:max-w-3xl">
          <div className="grid gap-6 sm:grid-cols-2">
            <img src={product.image} alt={product.name} className="w-full rounded-xl bg-secondary object-cover" />
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category}</p>
              <h3 className="mt-1 font-display text-2xl font-bold">{product.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold">{inr(product.price)}</span>
                <span className="text-sm text-muted-foreground line-through">{inr(product.originalPrice)}</span>
              </div>
              <ul className="mt-4 space-y-1 text-sm">
                <li>· Premium engineered upper</li>
                <li>· Comfort-tech midsole</li>
                <li>· Lightweight, breathable build</li>
                <li>· 30-day easy returns</li>
              </ul>
              <div className="mt-6 flex gap-2">
                <Button className="flex-1 rounded-full" onClick={() => { handleAdd(true); setQuick(false); }}>Add to Cart</Button>
                <Button variant="outline" className="rounded-full" onClick={() => setQuick(false)}>Close</Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <CheckoutDialog
        open={buyOpen}
        onOpenChange={setBuyOpen}
        subtotal={product.price * qty}
        discount={0}
        shipping={product.price * qty >= 3000 ? 0 : 149}
        total={product.price * qty + (product.price * qty >= 3000 ? 0 : 149)}
        onSuccess={() => setBuyOpen(false)}
      />
    </article>
  );
}
