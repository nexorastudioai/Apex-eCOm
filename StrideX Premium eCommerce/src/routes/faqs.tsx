import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — StrideX" },
      { name: "description", content: "Answers to common questions about shipping, returns, warranty, payments, orders and sizes at StrideX." },
      { property: "og:title", content: "StrideX FAQs" },
      { property: "og:description", content: "Shipping, returns, warranty, payments, orders and sizes." },
      { property: "og:url", content: "/faqs" },
    ],
    links: [{ rel: "canonical", href: "/faqs" }],
  }),
  component: FAQs,
});

const groups = [
  {
    title: "Shipping",
    items: [
      { q: "How long does delivery take?", a: "Metro cities: 2–3 business days. Rest of India: 4–6 business days. Express options are available at checkout." },
      { q: "Do you offer free shipping?", a: "Yes — free standard shipping on all orders over ₹3,000." },
    ],
  },
  {
    title: "Returns & Warranty",
    items: [
      { q: "What is your return policy?", a: "Unworn shoes in original packaging can be returned within 30 days for a full refund." },
      { q: "Is there a warranty?", a: "Every pair carries a 6-month manufacturing warranty covering material and stitching defects." },
    ],
  },
  {
    title: "Payments",
    items: [
      { q: "Which payment methods are supported?", a: "UPI, Google Pay, PhonePe, Paytm, Visa, MasterCard, Net Banking and Cash on Delivery." },
      { q: "Is checkout secure?", a: "All transactions are protected with 256-bit SSL encryption and PCI-DSS compliant processors." },
    ],
  },
  {
    title: "Orders & Sizes",
    items: [
      { q: "How do I track my order?", a: "You'll receive an SMS and email with a tracking link within 24 hours of dispatch." },
      { q: "How do StrideX shoes fit?", a: "Our shoes run true to size (UK). For half sizes, we recommend sizing up." },
    ],
  },
];

function FAQs() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Support</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Frequently Asked Questions</h1>
      </header>

      <div className="mt-10 space-y-8">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="mb-2 font-display text-lg font-semibold">{g.title}</h2>
            <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-4 shadow-soft">
              {g.items.map((it) => (
                <AccordionItem key={it.q} value={it.q} className="border-b last:border-0">
                  <AccordionTrigger className="text-left text-sm font-medium">{it.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{it.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
      </div>
    </div>
  );
}
