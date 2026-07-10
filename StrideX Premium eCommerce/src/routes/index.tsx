import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { FeatureBar } from "@/components/site/FeatureBar";
import { Categories } from "@/components/site/Categories";
import { FeaturedCollection } from "@/components/site/FeaturedCollection";
import { LimitedOffer } from "@/components/site/LimitedOffer";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Reviews } from "@/components/site/Reviews";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <FeatureBar />
      <Categories />
      <FeaturedCollection />
      <LimitedOffer />
      <WhyChoose />
      <Reviews />
    </>
  );
}
