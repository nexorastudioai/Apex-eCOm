import { Link } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const cart = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2" aria-label="StrideX home">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground font-display text-lg font-bold">S</span>
          <span className="font-display text-xl font-bold tracking-tight">StrideX</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button aria-label="Search" className="hidden rounded-full p-2 text-foreground/70 hover:bg-secondary hover:text-foreground sm:inline-flex">
            <Search className="h-5 w-5" />
          </button>
          <button aria-label="Wishlist" className="hidden rounded-full p-2 text-foreground/70 hover:bg-secondary hover:text-foreground sm:inline-flex">
            <Heart className="h-5 w-5" />
          </button>
          <button aria-label="Account" className="hidden rounded-full p-2 text-foreground/70 hover:bg-secondary hover:text-foreground sm:inline-flex">
            <User className="h-5 w-5" />
          </button>
          <button
            onClick={cart.open}
            aria-label={`Open cart (${cart.count} items)`}
            className="relative rounded-full p-2 text-foreground/80 hover:bg-secondary hover:text-foreground"
          >
            <ShoppingBag className="h-5 w-5" />
            {cart.count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                {cart.count}
              </span>
            )}
          </button>
          <Button asChild size="sm" className="ml-1 hidden rounded-full bg-primary px-4 text-primary-foreground hover:bg-primary/90 md:inline-flex">
            <Link to="/shop">Shop Now</Link>
          </Button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="ml-1 rounded-full p-2 hover:bg-secondary lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6" aria-label="Mobile">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium text-foreground/80 hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <Button asChild className="mt-2 rounded-full">
              <Link to="/shop" onClick={() => setMobileOpen(false)}>Shop Now</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
