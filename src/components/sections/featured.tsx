import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, MapPin, Users } from "lucide-react";
import { opportunities } from "@/lib/mock-data";

export function Featured() {
  const featured = opportunities.slice(0, 3);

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
              Open seats this week.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Verified clinics and labs currently accepting trainees.
            </p>
          </div>
          <Link
            href="/opportunities"
            className="btn btn-ghost gap-2 px-0 py-0 text-sm font-semibold text-primary"
          >
            View all opportunities
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((opp) => {
            const seatsLeft = opp.seats - opp.seatsTaken;
            return (
              <li key={opp.id}>
                <Link
                  href={`/opportunities/${opp.id}`}
                  className="card-lift group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 hover:border-primary/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-muted">
                      {opp.providerType}
                    </span>
                    {opp.verified && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-verified-ink">
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        Verified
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
                      {opp.city}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {opp.hoursPerWeek} h/week
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {seatsLeft > 0
                        ? `${seatsLeft} seat${seatsLeft > 1 ? "s" : ""} left`
                        : "Full"}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {opp.summary}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-primary">
                    View details
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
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
