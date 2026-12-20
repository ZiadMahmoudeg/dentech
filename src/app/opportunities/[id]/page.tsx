import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpportunityDetailView } from "@/components/opportunity-detail-view";
import { getSessionUser } from "@/lib/auth";
import { getOpportunityById, hasUserApplied } from "@/lib/entities";

export const instant = false;

export async function generateMetadata(
  props: PageProps<"/opportunities/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const opp = await getOpportunityById(id);
  return {
    title: opp ? opp.title : "Opportunity not found",
    description: opp?.summary,
  };
}

export default async function OpportunityDetailPage(
  props: PageProps<"/opportunities/[id]">,
) {
  const { id } = await props.params;
  const opp = await getOpportunityById(id);

  if (!opp) {
    notFound();
  }

  const user = await getSessionUser();
  const alreadyApplied = user ? await hasUserApplied(user.id, opp.id) : false;

  return (
    <OpportunityDetailView
      opp={opp}
      isLoggedIn={Boolean(user)}
      alreadyApplied={alreadyApplied}
    />
  );
}
