import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { inr } from "@/lib/products";
import { toast } from "sonner";

type Props = {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  onSuccess: () => void;
};

export function CheckoutDialog({ open, onOpenChange, subtotal, discount, shipping, total, onSuccess }: Props) {
  const [placed, setPlaced] = useState(false);
  const [payment, setPayment] = useState("UPI");
  const gst = Math.round((subtotal - discount) * 0.05);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    toast.success("Order placed successfully");
    setTimeout(() => {
      onSuccess();
      setPlaced(false);
      onOpenChange(false);
    }, 2200);
  };

  const inputClass =
    "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Secure Checkout</DialogTitle>
        </DialogHeader>

        {placed ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center animate-fade-in">
            <CheckCircle2 className="h-16 w-16 text-accent" />
            <h3 className="font-display text-2xl font-bold">Order Placed!</h3>
            <p className="text-sm text-muted-foreground">Thanks for shopping with StrideX. A confirmation is on its way.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-6 md:grid-cols-5">
            <div className="space-y-5 md:col-span-3">
              <section>
                <h4 className="mb-2 font-display font-semibold">Shipping Address</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input required placeholder="Full name" className={`${inputClass} col-span-2`} />
                  <input required placeholder="Phone" className={inputClass} />
                  <input required type="email" placeholder="Email" className={inputClass} />
                  <input required placeholder="Address line" className={`${inputClass} col-span-2`} />
                  <input required placeholder="City" className={inputClass} />
                  <input required placeholder="PIN code" className={inputClass} />
                </div>
              </section>

              <section>
                <h4 className="mb-2 font-display font-semibold">Payment Method</h4>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {["UPI", "Google Pay", "PhonePe", "Paytm", "Visa", "MasterCard", "Net Banking", "COD"].map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPayment(p)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                        payment === p ? "border-accent bg-accent/10 text-accent" : "border-border hover:border-foreground/40"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-accent" /> 256-bit SSL Secure Payment
                </p>
              </section>
            </div>

            <aside className="rounded-2xl border bg-secondary/40 p-5 md:col-span-2">
              <h4 className="font-display font-semibold">Order Summary</h4>
              <dl className="mt-3 space-y-1.5 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums">{inr(subtotal)}</dd></div>
                {discount > 0 && <div className="flex justify-between text-accent"><dt>Coupon</dt><dd className="tabular-nums">− {inr(discount)}</dd></div>}
                <div className="flex justify-between"><dt className="text-muted-foreground">GST (5%)</dt><dd className="tabular-nums">{inr(gst)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd className="tabular-nums">{shipping === 0 ? "Free" : inr(shipping)}</dd></div>
                <div className="flex justify-between border-t pt-2 text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{inr(total + gst)}</dd></div>
              </dl>
              <Button className="mt-5 w-full rounded-full bg-primary py-6 text-base font-semibold hover:bg-primary/90" type="submit">
                Place Order
              </Button>
            </aside>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
