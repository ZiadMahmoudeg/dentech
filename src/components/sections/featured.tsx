"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, MapPin, Users } from "lucide-react";
import type { Opportunity } from "@/lib/mock-data";
import { useI18n } from "@/components/language-provider";

export function Featured({ opportunities }: { opportunities: Opportunity[] }) {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="featured-heading"
      className="border-t border-line bg-frost"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2
              id="featured-heading"
              className="text-3xl font-semibold tracking-tight text-sea sm:text-4xl"
            >
              {t.featured.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {t.featured.subtitle}
            </p>
          </div>
          <Link
            href="/opportunities"
            className="btn btn-ghost gap-2 px-0 py-0 text-sm font-semibold text-primary"
          >
            {t.featured.viewAll}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((opp) => {
            const seatsLeft = opp.seats - opp.seatsTaken;
            return (
              <li key={opp.id}>
                <Link
                  href={`/opportunities/${opp.id}`}
                  className="card-lift group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 hover:border-primary/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-muted">
                      {t.opportunities.providerTypeMap[opp.providerType] ??
                        opp.providerType}
                    </span>
                    {opp.verified ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-verified-ink">
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.featured.verified}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-warn">
                        {t.featured.pending}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-semibold leading-snug text-sea transition-colors group-hover:text-primary">
                    {opp.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{opp.provider}</p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.opportunities.cityMap[opp.city] ?? opp.city}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {opp.hoursPerWeek} {t.featured.hPerWeek}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {seatsLeft > 0
                        ? `${seatsLeft} ${seatsLeft > 1 ? t.featured.seatsLeft : t.featured.seatLeft}`
                        : t.featured.full}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {opp.summary}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-primary">
                    {t.featured.viewDetails}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
