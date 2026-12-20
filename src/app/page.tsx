import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Featured } from "@/components/sections/featured";
import { Testimonials } from "@/components/sections/testimonials";
import { Cta } from "@/components/sections/cta";
import { listOpportunities } from "@/lib/entities";
import { Suspense } from "react";

async function FeaturedLive() {
  const all = await listOpportunities();
  return <Featured opportunities={all.slice(0, 3)} />;
}

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Suspense fallback={<Featured opportunities={[]} />}>
        <FeaturedLive />
      </Suspense>
      <Testimonials />
      <Cta />
    </>
  );
}
