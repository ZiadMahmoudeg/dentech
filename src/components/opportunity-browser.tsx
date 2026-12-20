"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  MapPin,
  Search,
  Users,
  X,
} from "lucide-react";
import { cities, tracks } from "@/lib/mock-data";
import type { Opportunity, Track } from "@/lib/mock-data";
import { useI18n } from "./language-provider";

export function OpportunityBrowser({
  opportunities,
}: {
  opportunities: Opportunity[];
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All cities");
  const [track, setTrack] = useState<Track | "All tracks">("All tracks");

  const cityOptions = useMemo(() => {
    const dynamicCities = opportunities.map((opp) => opp.city);
    return Array.from(new Set([...cities, ...dynamicCities]));
  }, [opportunities]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((opp) => {
      if (city !== "All cities" && opp.city !== city) return false;
      if (track !== "All tracks" && opp.track !== track) return false;
      if (
        q &&
        !opp.title.toLowerCase().includes(q) &&
        !opp.provider.toLowerCase().includes(q) &&
        !opp.specialty.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [opportunities, query, city, track]);

  const hasFilters =
    query !== "" || city !== "All cities" || track !== "All tracks";

  function trackLabel(option: Track | "All tracks") {
    if (option === "Clinical") return t.opportunities.clinical;
    if (option === "Prosthetics") return t.opportunities.prosthetics;
    return t.opportunities.allTracks;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-sea sm:text-4xl">
          {t.opportunities.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          {t.opportunities.subtitle}
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <label htmlFor="opp-search" className="sr-only">
              {t.opportunities.searchPlaceholder}
            </label>
            <input
              id="opp-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.opportunities.searchPlaceholder}
              className="w-full rounded-lg border border-line bg-ice py-2.5 ps-10 pe-4 text-sm text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <div>
              <label htmlFor="opp-city" className="sr-only">
                {t.opportunities.allCities}
              </label>
              <select
                id="opp-city"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="w-full rounded-lg border border-line bg-ice px-3.5 py-2.5 text-sm text-sea focus:border-primary focus:outline-none sm:w-44"
              >
                {cityOptions.map((option) => (
                  <option key={option} value={option}>
                    {t.opportunities.cityMap[option] ?? option}
                  </option>
                ))}
              </select>
            </div>

            <div
              role="group"
              aria-label="Filter by track"
              className="flex rounded-lg border border-line bg-ice p-1"
            >
              {tracks.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTrack(option)}
                  aria-pressed={track === option}
                  className={`btn flex-1 rounded-md px-3.5 py-1.5 text-sm font-medium ${
                    track === option
                      ? "bg-surface text-sea shadow-sm"
                      : "text-muted hover:text-sea"
                  }`}
                >
                  {trackLabel(option)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {hasFilters && (
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
            <p className="text-sm text-muted" role="status">
              {results.length}{" "}
              {results.length === 1
                ? t.opportunities.resultOne
                : t.opportunities.resultMany}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCity("All cities");
                setTrack("All tracks");
              }}
              className="btn btn-ghost gap-1.5 px-0 py-0 text-sm font-medium text-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              {t.opportunities.clearFilters}
            </button>
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center">
          <p className="text-base font-semibold text-sea">
            {t.opportunities.emptyTitle}
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
            {t.opportunities.emptyBody}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCity("All cities");
              setTrack("All tracks");
            }}
            className="btn btn-outline mt-6 px-5 py-2.5"
          >
            {t.opportunities.clearFilters}
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((opp) => {
            const seatsLeft = opp.seats - opp.seatsTaken;
            const isFull = seatsLeft <= 0;
            return (
              <li key={opp.id} className="h-full">
                <Link
                  href={`/opportunities/${opp.id}`}
                  className="card-lift group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 hover:border-primary/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-frost px-2.5 py-1 text-xs font-medium text-sea">
                      {opp.track === "Clinical"
                        ? t.opportunities.clinical
                        : t.opportunities.prosthetics}
                    </span>
                    {opp.verified ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-verified-ink">
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.opportunities.verified}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-warn">
                        {t.opportunities.pending}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-base font-semibold leading-snug text-sea transition-colors group-hover:text-primary">
                    {opp.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">{opp.provider}</p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.opportunities.cityMap[opp.city] ?? opp.city}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {opp.hoursPerWeek} {t.opportunities.hPerWeek}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {isFull
                        ? t.opportunities.full
                        : `${seatsLeft} ${t.opportunities.of} ${opp.seats} ${t.opportunities.left}`}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {opp.summary}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-primary">
                    {isFull
                      ? t.opportunities.joinWaitlist
                      : t.opportunities.viewDetails}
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
      )}
    </div>
  );
}
