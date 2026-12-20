import type { Metadata } from "next";
import { OpportunityBrowser } from "@/components/opportunity-browser";
import { listOpportunities } from "@/lib/entities";

export const metadata: Metadata = {
  title: "Training opportunities",
  description:
    "Browse supervised clinical and dental prosthetics training positions from verified clinics, centers, and laboratories.",
};

export const instant = false;

export default async function OpportunitiesPage() {
  const opportunities = await listOpportunities();
  return <OpportunityBrowser opportunities={opportunities} />;
}
