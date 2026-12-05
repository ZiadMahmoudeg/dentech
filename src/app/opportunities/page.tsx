import type { Metadata } from "next";
import { OpportunityBrowser } from "@/components/opportunity-browser";

export const metadata: Metadata = {
  title: "Training opportunities",
  description:
    "Browse supervised clinical and dental prosthetics training positions from verified clinics, centers, and laboratories.",
};

export default function OpportunitiesPage() {
  return <OpportunityBrowser />;
}
