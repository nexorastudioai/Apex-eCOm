import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About StrideX — Move Beyond Limits" },
      { name: "description", content: "The story, mission and vision behind StrideX — premium footwear engineered for performance and crafted for the everyday." },
      { property: "og:title", content: "About StrideX" },
      { property: "og:description", content: "Our story, mission and vision." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Our Story</p>
        <h1 className="mt-2 font-display text-5xl font-bold tracking-tight">Move Beyond Limits</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          StrideX was born from a simple idea — that premium performance shouldn't be a compromise between craft and speed.
        </p>
      </header>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <h2 className="font-display text-2xl font-bold">Mission</h2>
          <p className="mt-3 text-muted-foreground">
            To design footwear that elevates every stride — combining engineered performance with the quiet luxury of a well-made object. Six silhouettes. Zero shortcuts.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <h2 className="font-display text-2xl font-bold">Vision</h2>
          <p className="mt-3 text-muted-foreground">
            A world where the shoes you wear help you go further — on the road, in the gym, on the pitch, up the mountain, and through the city.
          </p>
        </section>
      </div>

      <section className="mt-10 rounded-3xl bg-primary p-10 text-primary-foreground shadow-elegant">
        <h2 className="font-display text-3xl font-bold">Our craft</h2>
        <p className="mt-3 max-w-3xl text-primary-foreground/80">
          Every StrideX pair is engineered in-house — from adaptive-foam midsoles to full-grain leather uppers. We choose fewer materials, but better ones. We test on real athletes, in real conditions. And we build to last.
        </p>
      </section>
    </div>
  );
}
