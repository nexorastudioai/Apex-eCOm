import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-store";
import { inr } from "@/lib/products";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CheckoutDialog } from "./CheckoutDialog";

export function CartDrawer() {
  const cart = useCart();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const shipping = cart.subtotal > 0 && cart.subtotal < 3000 ? 149 : 0;
  const total = Math.max(0, cart.subtotal - discount) + shipping;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "STRIDE10") {
      setDiscount(Math.round(cart.subtotal * 0.1));
      toast.success("Coupon applied — 10% off");
    } else {
      setDiscount(0);
      toast.error("Invalid coupon. Try STRIDE10");
    }
  };

  return (
    <>
      <Sheet open={cart.isOpen} onOpenChange={(o) => (o ? cart.open() : cart.close())}>
        <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="font-display text-2xl">Your Cart ({cart.count})</SheetTitle>
          </SheetHeader>

          {cart.items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary">
                <ShoppingBag className="h-7 w-7 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium">Your cart is empty</p>
                <p className="text-sm text-muted-foreground">Discover our latest drops.</p>
              </div>
              <Button onClick={cart.close} className="rounded-full">Continue Shopping</Button>
            </div>
          ) : (
            <>
              <div className="-mx-6 flex-1 overflow-y-auto px-6">
                <ul className="divide-y">
                  {cart.items.map((it) => (
                    <li key={it.key} className="flex gap-3 py-4">
                      <img src={it.product.image} alt={it.product.name} loading="lazy" className="h-24 w-24 shrink-0 rounded-lg bg-secondary object-cover" />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-medium">{it.product.name}</p>
                            <p className="text-xs text-muted-foreground">{it.size} · {it.color}</p>
                          </div>
                          <button onClick={() => cart.remove(it.key)} aria-label="Remove item" className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full border">
                            <button onClick={() => cart.update(it.key, it.quantity - 1)} aria-label="Decrease" className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary">
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm tabular-nums">{it.quantity}</span>
                            <button onClick={() => cart.update(it.key, it.quantity + 1)} aria-label="Increase" className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="font-semibold tabular-nums">{inr(it.product.price * it.quantity)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-4 border-t pt-4">
                <div className="flex gap-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code (try STRIDE10)"
                    className="w-full rounded-full border border-input bg-background px-4 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                  <Button variant="outline" className="rounded-full" onClick={applyCoupon}>Apply</Button>
                </div>
                <dl className="space-y-1 text-sm">
                  <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums">{inr(cart.subtotal)}</dd></div>
                  {discount > 0 && (
                    <div className="flex justify-between text-accent"><dt>Discount</dt><dd className="tabular-nums">− {inr(discount)}</dd></div>
                  )}
                  <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd className="tabular-nums">{shipping === 0 ? "Free" : inr(shipping)}</dd></div>
                  <div className="flex justify-between border-t pt-2 text-base font-semibold"><dt>Grand Total</dt><dd className="tabular-nums">{inr(total)}</dd></div>
                </dl>
                <Button
                  className="w-full rounded-full bg-primary py-6 text-base font-semibold text-primary-foreground hover:bg-primary/90"
                  onClick={() => setCheckoutOpen(true)}
                >
                  Checkout · {inr(total)}
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        subtotal={cart.subtotal}
        discount={discount}
        shipping={shipping}
        total={total}
        onSuccess={() => {
          cart.clear();
          setCoupon("");
          setDiscount(0);
          cart.close();
        }}
      />
    </>
  );
}
