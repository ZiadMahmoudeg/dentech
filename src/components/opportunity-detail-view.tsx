"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Users,
} from "lucide-react";
import type { Opportunity } from "@/lib/mock-data";
import { applyToOpportunityAction } from "@/lib/entity-actions";
import { useI18n } from "./language-provider";

export function OpportunityDetailView({
  opp,
  isLoggedIn,
  alreadyApplied,
}: {
  opp: Opportunity;
  isLoggedIn: boolean;
  alreadyApplied: boolean;
}) {
  const { t } = useI18n();
  const seatsLeft = opp.seats - opp.seatsTaken;
  const isFull = seatsLeft <= 0;
  const tasks = t.detail.tasks[opp.track] ?? t.detail.tasks.Clinical;
  const trackLabel =
    opp.track === "Clinical"
      ? t.opportunities.clinical
      : t.opportunities.prosthetics;
  const cityLabel = t.opportunities.cityMap[opp.city] ?? opp.city;
  const providerTypeLabel =
    t.opportunities.providerTypeMap[opp.providerType] ?? opp.providerType;

  const facts = [
    { icon: MapPin, label: t.detail.location, value: cityLabel },
    {
      icon: Clock,
      label: t.detail.weeklyHours,
      value: `${opp.hoursPerWeek} ${t.detail.hoursUnit}`,
    },
    {
      icon: CalendarDays,
      label: t.detail.duration,
      value: `${opp.durationWeeks} ${t.detail.weeksUnit}`,
    },
    {
      icon: Users,
      label: t.detail.seats,
      value: `${seatsLeft} ${t.detail.of} ${opp.seats} ${t.detail.available}`,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <Link
        href="/opportunities"
        className="btn btn-ghost gap-1.5 px-0 py-0 text-sm font-medium"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        {t.detail.back}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-frost px-3 py-1 text-xs font-medium text-sea">
              {trackLabel}
            </span>
            {opp.verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-verified-soft px-3 py-1 text-xs font-medium text-verified-ink">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t.detail.verifiedProvider}
              </span>
            ) : (
              <span className="rounded-full bg-warn-soft px-3 py-1 text-xs font-medium text-warn">
                {t.detail.pendingVerification}
              </span>
            )}
            <span className="text-xs text-muted">
              {t.detail.posted} {opp.postedAgo}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-sea sm:text-4xl">
            {opp.title}
          </h1>
          <p className="mt-3 text-lg text-muted">
            {opp.provider} · {providerTypeLabel}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-sea">
            {opp.summary}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="rounded-xl border border-line bg-surface p-4"
                >
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  <dt className="mt-2.5 text-xs text-muted">{fact.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-sea">
                    {fact.value}
                  </dd>
                </div>
              );
            })}
          </dl>

          <section className="mt-10" aria-labelledby="tasks-heading">
            <h2
              id="tasks-heading"
              className="text-xl font-semibold tracking-tight text-sea"
            >
              {t.detail.whatYouWillDo}
            </h2>
            <ul className="mt-4 space-y-3">
              {tasks.map((task) => (
                <li
                  key={task}
                  className="flex gap-3 text-base leading-relaxed text-sea"
                >
                  <span
                    className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-verified-soft text-verified-ink"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {task}
                </li>
              ))}
            </ul>
          </section>

          <section
            className="mt-10 rounded-2xl border border-line bg-frost p-6"
            aria-labelledby="supervision-heading"
          >
            <h2
              id="supervision-heading"
              className="text-base font-semibold text-sea"
            >
              {t.detail.supervisionTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.detail.supervisionBody}
            </p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-[0_16px_48px_-28px_rgba(10,46,56,0.3)]">
            <div className="flex items-baseline justify-between">
              <p className="text-sm text-muted">{t.detail.totalHours}</p>
              <p className="text-2xl font-semibold tracking-tight text-sea">
                {opp.totalHours} h
              </p>
            </div>
            <div className="mt-3 border-t border-line pt-3">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-muted">{t.detail.schedule}</span>
                <span className="font-medium text-sea">{opp.schedule}</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between text-sm">
                <span className="text-muted">{t.detail.specialty}</span>
                <span className="font-medium text-sea">{opp.specialty}</span>
              </div>
            </div>

            {alreadyApplied ? (
              <div className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-verified-soft px-5 py-3.5 text-sm font-semibold text-verified-ink">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                {t.detail.appliedBtn}
              </div>
            ) : isLoggedIn ? (
              <form action={applyToOpportunityAction.bind(null, opp.id)}>
                <button
                  type="submit"
                  className="btn btn-primary mt-6 flex w-full items-center justify-center px-5 py-3.5"
                >
                  {isFull ? t.detail.waitlistBtn : t.detail.applyBtn}
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="btn btn-primary mt-6 flex w-full items-center justify-center px-5 py-3.5"
              >
                {t.detail.signInToApply}
              </Link>
            )}

            <p className="mt-3 text-center text-xs leading-relaxed text-muted">
              {isFull
                ? t.detail.fullHint
                : `${seatsLeft} ${t.detail.seatsRemaining}`}
            </p>
          </div>

          <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm font-semibold text-sea">
              {t.detail.aboutProvider}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {opp.provider} {t.detail.aboutBodyPrefix}{" "}
              {providerTypeLabel.toLowerCase()} {t.detail.aboutBodyMid}{" "}
              {trackLabel.toLowerCase()} {t.detail.aboutBodyEnd}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
