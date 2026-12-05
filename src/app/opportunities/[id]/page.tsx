import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Users,
} from "lucide-react";
import { opportunities } from "@/lib/mock-data";

export function generateStaticParams() {
  return opportunities.map((opp) => ({ id: opp.id }));
}

const taskSets: Record<string, string[]> = {
  Clinical: [
    "Chairside assistance during examinations and procedures",
    "Instrument preparation and sterilization workflow",
    "Patient record updates and treatment charting",
    "Direct supervision by a licensed dentist on every shift",
  ],
  Prosthetics: [
    "Hands-on fabrication steps under a certified technician",
    "CAD/CAM software design and milling machine operation",
    "Quality checks on models, frameworks, and finished units",
    "Documentation of each case in your training log",
  ],
};

export async function generateMetadata(
  props: PageProps<"/opportunities/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const opp = opportunities.find((item) => item.id === id);
  return {
    title: opp ? opp.title : "Opportunity not found",
    description: opp?.summary,
  };
}

export default async function OpportunityDetailPage(
  props: PageProps<"/opportunities/[id]">,
) {
  const { id } = await props.params;
  const opp = opportunities.find((item) => item.id === id);

  if (!opp) {
    notFound();
  }

  const seatsLeft = opp.seats - opp.seatsTaken;
  const isFull = seatsLeft <= 0;
  const tasks = taskSets[opp.track] ?? taskSets.Clinical;

  const facts = [
    { icon: MapPin, label: "Location", value: opp.city },
    { icon: Clock, label: "Weekly hours", value: `${opp.hoursPerWeek} hours` },
    { icon: CalendarDays, label: "Duration", value: `${opp.durationWeeks} weeks` },
    { icon: Users, label: "Seats", value: `${seatsLeft} of ${opp.seats} available` },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <Link
        href="/opportunities"
        className="btn btn-ghost gap-1.5 px-0 py-0 text-sm font-medium"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All opportunities
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-frost px-3 py-1 text-xs font-medium text-sea">
              {opp.track} track
            </span>
            {opp.verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-verified-soft px-3 py-1 text-xs font-medium text-verified-ink">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Verified provider
              </span>
            ) : (
              <span className="rounded-full bg-warn-soft px-3 py-1 text-xs font-medium text-warn">
                Pending verification
              </span>
            )}
            <span className="text-xs text-muted">Posted {opp.postedAgo}</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-sea sm:text-4xl">
            {opp.title}
          </h1>
          <p className="mt-3 text-lg text-muted">
            {opp.provider} · {opp.providerType}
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
                  <Icon
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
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
              What you will do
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
              Supervision &amp; documentation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Every session is logged in the platform and approved by your
              supervisor. Completed hours accumulate toward a platform-issued
              completion certificate you can share with employers.
            </p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-[0_16px_48px_-28px_rgba(10,46,56,0.3)]">
            <div className="flex items-baseline justify-between">
              <p className="text-sm text-muted">Total training hours</p>
              <p className="text-2xl font-semibold tracking-tight text-sea">
                {opp.totalHours} h
              </p>
            </div>
            <div className="mt-3 border-t border-line pt-3">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-muted">Schedule</span>
                <span className="font-medium text-sea">{opp.schedule}</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between text-sm">
                <span className="text-muted">Specialty</span>
                <span className="font-medium text-sea">{opp.specialty}</span>
              </div>
            </div>

            <Link
              href="/register"
              className="btn btn-primary mt-6 flex w-full items-center justify-center px-5 py-3.5"
            >
              {isFull ? "Join the waitlist" : "Apply for this seat"}
            </Link>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted">
              {isFull
                ? "This spot is full — we will notify you if a seat opens."
                : `${seatsLeft} seat${seatsLeft > 1 ? "s" : ""} remaining · applications reviewed within 3 days`}
            </p>
          </div>

          <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm font-semibold text-sea">About the provider</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {opp.provider} is a {opp.providerType.toLowerCase()} offering
              supervised training on {opp.track.toLowerCase()} cases. Identity
              and credentials verified by DentTrain.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
