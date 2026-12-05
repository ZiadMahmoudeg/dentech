import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Clock,
  FileText,
  MapPin,
} from "lucide-react";
import { HoursCard } from "@/components/hours-card";
import { getSessionUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Dashboard",
};

// Reads the session cookie, so this route renders per request rather than prerendering.
export const instant = false;

const applications = [
  {
    id: "app-1",
    title: "General Dentistry Chairside Training",
    provider: "Smile Avenue Dental Clinic",
    city: "Cairo",
    status: "Accepted" as const,
    date: "12 Feb 2026",
  },
  {
    id: "app-2",
    title: "Digital Smile Design & CAD/CAM Intensive",
    provider: "Vertex Digital Dentistry",
    city: "New Cairo",
    status: "Under review" as const,
    date: "15 Feb 2026",
  },
  {
    id: "app-3",
    title: "Oral Surgery Assistants Program",
    provider: "El-Eman Hospital Dental Unit",
    city: "Cairo",
    status: "Submitted" as const,
    date: "17 Feb 2026",
  },
];

const statusStyles: Record<(typeof applications)[number]["status"], string> = {
  Accepted: "bg-verified-soft text-verified-ink",
  "Under review": "bg-warn-soft text-warn",
  Submitted: "bg-frost text-muted",
};

const upcoming = [
  { day: "Mon", date: "24 Feb", task: "Chairside assist · restorations", hours: 6 },
  { day: "Wed", date: "26 Feb", task: "Sterilization protocol shift", hours: 4 },
  { day: "Sat", date: "1 Mar", task: "Extraction chairside assist", hours: 2 },
];

const stats = [
  { label: "Verified hours", value: "124 / 160" },
  { label: "Active applications", value: "3" },
  { label: "Certificates earned", value: "1" },
];

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const firstName = user.name.split(" ")[0];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-muted">Saturday, 21 February 2026</p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-sea">
              Good morning, {firstName}
            </h1>
            <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
              {user.role === "provider" ? "Provider" : "Trainee"}
            </span>
          </div>
          <p className="mt-2 text-base text-muted">
            36 hours left on your current rotation.
          </p>
        </div>
        <Link
          href="/opportunities"
          className="btn btn-primary px-5 py-3"
        >
          Find more opportunities
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-line bg-surface p-5"
          >
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="mt-1.5 text-2xl font-semibold tracking-tight text-sea">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section aria-labelledby="apps-heading">
            <div className="flex items-center justify-between">
              <h2
                id="apps-heading"
                className="text-lg font-semibold tracking-tight text-sea"
              >
                Your applications
              </h2>
              <Link
                href="/opportunities"
                className="btn btn-ghost px-0 py-0 text-sm font-medium text-primary"
              >
                Browse more
              </Link>
            </div>

            <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
              {applications.map((app, index) => (
                <li
                  key={app.id}
                  className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                    index > 0 ? "border-t border-line" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-sea">
                      {app.title}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span>{app.provider}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {app.city}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3 w-3" aria-hidden="true" />
                        {app.date}
                      </span>
                    </p>
                  </div>
                  <span
                    className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[app.status]}`}
                  >
                    {app.status === "Accepted" && (
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {app.status}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="schedule-heading">
            <h2
              id="schedule-heading"
              className="text-lg font-semibold tracking-tight text-sea"
            >
              Upcoming sessions
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {upcoming.map((session) => (
                <li
                  key={session.date}
                  className="rounded-2xl border border-line bg-surface p-5"
                >
                  <div className="flex items-baseline justify-between">
                    <p className="text-sm font-semibold text-sea">
                      {session.day}
                    </p>
                    <p className="text-xs text-muted">{session.date}</p>
                  </div>
                  <p className="mt-2 text-sm leading-snug text-muted">
                    {session.task}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {session.hours} hours
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <HoursCard />

          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-sea">
                  Completion certificate
                </p>
                <p className="text-xs text-muted">Issued 4 Jan 2026</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Sterilization &amp; Infection Control — 40 verified hours, signed
              by supervisor Dr. Mark Farid.
            </p>
            <button
              type="button"
              className="btn btn-outline mt-4 w-full px-4 py-2.5"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
