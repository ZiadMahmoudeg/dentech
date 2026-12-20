"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock,
  FileText,
  MapPin,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { HoursCard } from "@/components/hours-card";
import { useI18n } from "@/components/language-provider";
import type {
  ApplicationStatus,
  DynamicApplication,
  DynamicOpportunity,
  DynamicTrainingLog,
  ManagedTrainingLog,
} from "@/lib/entities";
import {
  createOpportunityAction,
  deleteOpportunityAction,
  reviewTrainingLogAction,
  updateApplicationStatusAction,
} from "@/lib/entity-actions";
import type { Role } from "@/lib/auth";

const statusStyles: Record<ApplicationStatus, string> = {
  Accepted: "bg-verified-soft text-verified-ink",
  "Under review": "bg-warn-soft text-warn",
  Submitted: "bg-frost text-muted",
};

export function DashboardView({
  firstName,
  role,
  applications,
  managedApplications,
  opportunities,
  logs,
  managedLogs,
}: {
  firstName: string;
  role: Role;
  applications: DynamicApplication[];
  managedApplications: Array<
    DynamicApplication & { applicantName: string; applicantEmail: string }
  >;
  opportunities: DynamicOpportunity[];
  logs: DynamicTrainingLog[];
  managedLogs: ManagedTrainingLog[];
}) {
  const { t } = useI18n();
  const [postState, postAction, posting] = useActionState(
    createOpportunityAction,
    null,
  );

  const isProvider = role === "provider";
  const baseHours = 112;
  const target = 160;
  const approvedHours = logs
    .filter((entry) => entry.status === "Approved")
    .reduce((sum, entry) => sum + entry.hours, 0);
  const loggedTotal = Math.min(target, baseHours + approvedHours);
  const hoursLeft = Math.max(0, target - loggedTotal);
  const pendingReviewCount = managedLogs.filter(
    (entry) => entry.status === "Pending",
  ).length;

  const stats = isProvider
    ? [
        { label: t.dashboard.statPostedSpots, value: String(opportunities.length) },
        {
          label: t.dashboard.statApplications,
          value: String(managedApplications.length),
        },
        { label: t.dashboard.statPendingHours, value: String(pendingReviewCount) },
      ]
    : [
        { label: t.dashboard.statVerifiedHours, value: `${loggedTotal} / ${target}` },
        {
          label: t.dashboard.statApplications,
          value: String(applications.length),
        },
        { label: t.dashboard.statCertificates, value: "1" },
      ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-muted">2026</p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-sea">
              {t.dashboard.greeting} {firstName}
            </h1>
            <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
              {isProvider ? t.dashboard.providerBadge : t.dashboard.traineeBadge}
            </span>
          </div>
          <p className="mt-2 text-base text-muted">
            {hoursLeft > 0
              ? `${hoursLeft} ${t.dashboard.hoursLeftPrefix}`
              : t.dashboard.rotationComplete}
          </p>
        </div>
        <Link href="/opportunities" className="btn btn-primary px-5 py-3">
          {t.dashboard.findMoreBtn}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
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

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {isProvider && (
            <section aria-labelledby="review-hours-heading">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2
                    id="review-hours-heading"
                    className="text-lg font-semibold tracking-tight text-sea"
                  >
                    {t.dashboard.reviewHoursTitle}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {t.dashboard.reviewHoursSubtitle}
                  </p>
                </div>
              </div>

              {managedLogs.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface p-6 text-sm text-muted">
                  {t.dashboard.noLogsToReview}
                </div>
              ) : (
                <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
                  {managedLogs.map((log, idx) => (
                    <li
                      key={log.id}
                      className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                        idx > 0 ? "border-t border-line" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-sea">
                          {log.task} · {log.hours}h
                        </p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                          <span className="font-medium text-sea">
                            {log.traineeName} ({log.traineeEmail})
                          </span>
                          <span>{log.day}</span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                              log.status === "Approved"
                                ? "bg-verified-soft text-verified-ink"
                                : log.status === "Rejected"
                                  ? "bg-warn-soft text-warn"
                                  : "bg-frost text-muted"
                            }`}
                          >
                            {log.status === "Approved"
                              ? t.hoursCard.approvedBadge
                              : log.status === "Rejected"
                                ? t.hoursCard.rejectedBadge
                                : t.hoursCard.pendingBadge}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <form
                          action={reviewTrainingLogAction.bind(
                            null,
                            log.id,
                            "Approved",
                          )}
                        >
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1 rounded-full bg-verified-soft px-3 py-1.5 text-xs font-medium text-verified-ink transition-opacity hover:opacity-90"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.dashboard.approveBtn}
                          </button>
                        </form>
                        <form
                          action={reviewTrainingLogAction.bind(
                            null,
                            log.id,
                            "Rejected",
                          )}
                        >
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1 rounded-full bg-warn-soft px-3 py-1.5 text-xs font-medium text-warn transition-opacity hover:opacity-90"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.dashboard.rejectBtn}
                          </button>
                        </form>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {isProvider && (
            <section
              aria-labelledby="post-opp-heading"
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <h2
                id="post-opp-heading"
                className="text-lg font-semibold tracking-tight text-sea"
              >
                {t.dashboard.postSpotTitle}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {t.dashboard.postSpotSubtitle}
              </p>

              <form action={postAction} className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldTitle}
                  </label>
                  <input
                    name="title"
                    required
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldProvider}
                  </label>
                  <input
                    name="provider"
                    required
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldType}
                  </label>
                  <select
                    name="providerType"
                    defaultValue="Dental Clinic"
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  >
                    <option value="Dental Clinic">
                      {t.opportunities.providerTypeMap["Dental Clinic"]}
                    </option>
                    <option value="Dental Center">
                      {t.opportunities.providerTypeMap["Dental Center"]}
                    </option>
                    <option value="Prosthetics Lab">
                      {t.opportunities.providerTypeMap["Prosthetics Lab"]}
                    </option>
                    <option value="CAD/CAM Lab">
                      {t.opportunities.providerTypeMap["CAD/CAM Lab"]}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldTrack}
                  </label>
                  <select
                    name="track"
                    defaultValue="Clinical"
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  >
                    <option value="Clinical">{t.opportunities.clinical}</option>
                    <option value="Prosthetics">
                      {t.opportunities.prosthetics}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldCity}
                  </label>
                  <select
                    name="city"
                    defaultValue="Cairo"
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  >
                    {["Cairo", "New Cairo", "Giza", "Alexandria", "Mansoura"].map(
                      (c) => (
                        <option key={c} value={c}>
                          {t.opportunities.cityMap[c] ?? c}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldSpecialty}
                  </label>
                  <input
                    name="specialty"
                    defaultValue="General dentistry"
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldSchedule}
                  </label>
                  <input
                    name="schedule"
                    defaultValue="Sat, Mon, Wed — mornings"
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 sm:col-span-2">
                  <div>
                    <label className="block text-xs font-medium text-sea">
                      {t.dashboard.fieldHoursPerWeek}
                    </label>
                    <input
                      name="hoursPerWeek"
                      type="number"
                      min={1}
                      max={48}
                      defaultValue={12}
                      className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-sea">
                      {t.dashboard.fieldDurationWeeks}
                    </label>
                    <input
                      name="durationWeeks"
                      type="number"
                      min={1}
                      max={52}
                      defaultValue={12}
                      className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-sea">
                      {t.dashboard.fieldSeats}
                    </label>
                    <input
                      name="seats"
                      type="number"
                      min={1}
                      max={20}
                      defaultValue={3}
                      className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-sea">
                    {t.dashboard.fieldSummary}
                  </label>
                  <textarea
                    name="summary"
                    rows={2}
                    required
                    className="mt-1 w-full rounded-lg border border-line bg-ice px-3 py-2 text-sm text-sea focus:border-primary focus:outline-none"
                  />
                </div>

                {postState?.error && (
                  <p
                    role="alert"
                    className="sm:col-span-2 rounded-lg bg-warn-soft px-3 py-2 text-xs font-medium text-warn"
                  >
                    {postState.error}
                  </p>
                )}
                {postState?.success && (
                  <p
                    role="status"
                    className="sm:col-span-2 rounded-lg bg-verified-soft px-3 py-2 text-xs font-medium text-verified-ink"
                  >
                    {t.dashboard.publishedMsg}
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={posting}
                    className="btn btn-primary px-5 py-2.5 text-sm"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    {posting ? t.dashboard.publishingBtn : t.dashboard.publishBtn}
                  </button>
                </div>
              </form>
            </section>
          )}

          <section aria-labelledby="apps-heading">
            <div className="flex items-center justify-between">
              <h2
                id="apps-heading"
                className="text-lg font-semibold tracking-tight text-sea"
              >
                {isProvider
                  ? t.dashboard.manageApplications
                  : t.dashboard.yourApplications}
              </h2>
              <Link
                href="/opportunities"
                className="btn btn-ghost px-0 py-0 text-sm font-medium text-primary"
              >
                {t.dashboard.browseMore}
              </Link>
            </div>

            {isProvider ? (
              managedApplications.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface p-6 text-sm text-muted">
                  {t.dashboard.noApplications}
                </div>
              ) : (
                <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
                  {managedApplications.map((app, index) => (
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
                          <span className="font-medium text-sea">
                            {app.applicantName} ({app.applicantEmail})
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <CalendarDays className="h-3 w-3" aria-hidden="true" />
                            {app.date}
                          </span>
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {(["Submitted", "Under review", "Accepted"] as ApplicationStatus[]).map(
                          (status) => (
                            <form
                              key={status}
                              action={updateApplicationStatusAction.bind(
                                null,
                                app.id,
                                status,
                              )}
                            >
                              <button
                                type="submit"
                                className={`rounded-full px-3 py-1 text-xs font-medium transition-opacity ${
                                  app.status === status
                                    ? statusStyles[status]
                                    : "bg-ice text-muted hover:text-sea"
                                }`}
                              >
                                {t.dashboard.statusMap[status] ?? status}
                              </button>
                            </form>
                          ),
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )
            ) : applications.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface p-6 text-sm text-muted">
                {t.dashboard.noApplications}
              </div>
            ) : (
              <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
                {applications.map((app, index) => (
                  <li
                    key={app.id}
                    className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                      index > 0 ? "border-t border-line" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/opportunities/${app.opportunityId}`}
                        className="truncate text-sm font-semibold text-sea hover:text-primary"
                      >
                        {app.title}
                      </Link>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                        <span>{app.provider}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {t.opportunities.cityMap[app.city] ?? app.city}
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
                      {t.dashboard.statusMap[app.status] ?? app.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {isProvider && opportunities.length > 0 && (
            <section aria-labelledby="posted-heading">
              <h2
                id="posted-heading"
                className="text-lg font-semibold tracking-tight text-sea"
              >
                {t.dashboard.statPostedSpots}
              </h2>
              <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
                {opportunities.slice(0, 6).map((opp, idx) => (
                  <li
                    key={opp.id}
                    className={`flex items-center justify-between gap-4 p-4 ${
                      idx > 0 ? "border-t border-line" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/opportunities/${opp.id}`}
                        className="truncate text-sm font-semibold text-sea hover:text-primary"
                      >
                        {opp.title}
                      </Link>
                      <p className="text-xs text-muted">
                        {opp.provider} ·{" "}
                        {t.opportunities.cityMap[opp.city] ?? opp.city}
                      </p>
                    </div>
                    <form action={deleteOpportunityAction.bind(null, opp.id)}>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-warn-soft hover:text-warn"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.dashboard.deleteBtn}
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="schedule-heading">
            <h2
              id="schedule-heading"
              className="text-lg font-semibold tracking-tight text-sea"
            >
              {t.dashboard.upcomingSessions}
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {t.dashboard.upcoming.map((session) => (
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
                    {session.hours} {t.dashboard.hoursUnit}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <HoursCard logs={logs} interactive baseHours={baseHours} />

          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-sea">
                  {t.dashboard.certificateTitle}
                </p>
                <p className="text-xs text-muted">
                  {t.dashboard.certificateIssued}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {t.dashboard.certificateBody}
            </p>
            <button
              type="button"
              className="btn btn-outline mt-4 w-full px-4 py-2.5"
            >
              {t.dashboard.downloadPdf}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
