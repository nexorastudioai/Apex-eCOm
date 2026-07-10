import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact StrideX — We're here to help" },
      { name: "description", content: "Reach the StrideX team by phone, email or at our flagship store. We reply within 24 hours." },
      { property: "og:title", content: "Contact StrideX" },
      { property: "og:description", content: "Phone, email, store address and contact form." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent — we'll reply within 24 hours.");
    (e.target as HTMLFormElement).reset();
  };

  const inputClass = "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:border-accent focus:outline-none";

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Contact</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Let's talk</h1>
        <p className="mt-3 text-muted-foreground">We reply within 24 hours, Mon–Sat.</p>
      </header>

      <div className="mt-14 grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {[
            { icon: Phone, title: "Phone", body: "+91 98765 43210" },
            { icon: Mail, title: "Email", body: "hello@stridex.com" },
            { icon: MapPin, title: "Flagship Store", body: "12 Linking Road, Bandra West, Mumbai 400050" },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
          <div className="overflow-hidden rounded-2xl border border-border bg-secondary shadow-soft">
            <div
              aria-label="Map placeholder"
              className="grid h-56 place-items-center text-sm text-muted-foreground"
              style={{ backgroundImage: "radial-gradient(circle at 30% 30%, oklch(0.55 0.22 258 / 0.15), transparent 60%), radial-gradient(circle at 70% 70%, oklch(0 0 0 / 0.06), transparent 60%)" }}
            >
              <div className="text-center">
                <MapPin className="mx-auto h-6 w-6 text-accent" />
                <p className="mt-1">Google Maps · Bandra West, Mumbai</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-3 rounded-2xl border border-border bg-card p-6 shadow-soft lg:col-span-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="Full name" className={inputClass} />
            <input required type="email" placeholder="Email" className={inputClass} />
          </div>
          <input placeholder="Subject" className={inputClass} />
          <textarea required rows={6} placeholder="How can we help?" className={inputClass} />
          <Button type="submit" size="lg" className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
}
