"use client";

import Link from "next/link";
import {
  BadgeCheck,
  Check,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { useI18n } from "@/components/language-provider";
import type {
  ApplicationStatus,
  DynamicApplication,
  DynamicOpportunity,
  ManagedTrainingLog,
  ManagedUser,
} from "@/lib/entities";
import {
  deleteOpportunityAction,
  deleteUserAction,
  reviewTrainingLogAction,
  toggleOpportunityVerifiedAction,
  updateApplicationStatusAction,
  updateUserRoleAction,
} from "@/lib/entity-actions";
import type { Role } from "@/lib/auth";

const statusStyles: Record<ApplicationStatus, string> = {
  Accepted: "bg-verified-soft text-verified-ink",
  "Under review": "bg-warn-soft text-warn",
  Submitted: "bg-frost text-muted",
};

export function AdminView({
  currentUserId,
  users,
  opportunities,
  applications,
  logs,
}: {
  currentUserId: string;
  users: ManagedUser[];
  opportunities: DynamicOpportunity[];
  applications: Array<
    DynamicApplication & { applicantName: string; applicantEmail: string }
  >;
  logs: ManagedTrainingLog[];
}) {
  const { t } = useI18n();

  const traineesCount = users.filter((u) => u.role === "trainee").length;
  const providersCount = users.filter((u) => u.role === "provider").length;
  const pendingHoursCount = logs.filter((l) => l.status === "Pending").length;

  const stats = [
    { label: t.admin.statUsers, value: users.length },
    { label: t.admin.statTrainees, value: traineesCount },
    { label: t.admin.statProviders, value: providersCount },
    { label: t.admin.statOpportunities, value: opportunities.length },
    { label: t.admin.statApplications, value: applications.length },
    { label: t.admin.statPendingHours, value: pendingHoursCount },
  ];

  function roleLabel(role: Role) {
    if (role === "admin") return t.admin.roleAdmin;
    if (role === "provider") return t.admin.roleProvider;
    return t.admin.roleTrainee;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {t.admin.ownerBadge}
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-sea sm:text-4xl">
            {t.admin.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-muted">
            {t.admin.subtitle}
          </p>
        </div>
        <Link href="/opportunities" className="btn btn-outline px-5 py-2.5">
          {t.footer.browseOpportunities}
        </Link>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-line bg-surface p-5"
          >
            <dt className="text-xs text-muted">{stat.label}</dt>
            <dd className="mt-1.5 text-2xl font-semibold tracking-tight text-sea">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 space-y-10">
        {/* Users & Roles */}
        <section aria-labelledby="admin-users-heading">
          <h2
            id="admin-users-heading"
            className="text-xl font-semibold tracking-tight text-sea"
          >
            {t.admin.usersTitle}
          </h2>
          <p className="mt-1 text-sm text-muted">{t.admin.usersSubtitle}</p>

          <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
            {users.map((u, idx) => (
              <li
                key={u.id}
                className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                  idx > 0 ? "border-t border-line" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm font-semibold text-sea">
                    <span>{u.name}</span>
                    {u.id === currentUserId && (
                      <span className="rounded-full bg-frost px-2 py-0.5 text-[11px] font-medium text-muted">
                        {t.admin.selfTag}
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted">{u.email}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(["trainee", "provider", "admin"] as Role[]).map((role) => (
                    <form
                      key={role}
                      action={updateUserRoleAction.bind(null, u.id, role)}
                    >
                      <button
                        type="submit"
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          u.role === role
                            ? "bg-primary text-on-primary"
                            : "bg-ice text-muted hover:text-sea"
                        }`}
                      >
                        {roleLabel(role)}
                      </button>
                    </form>
                  ))}
                  {u.id !== currentUserId && (
                    <form action={deleteUserAction.bind(null, u.id)}>
                      <button
                        type="submit"
                        aria-label={t.admin.deleteBtn}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-warn-soft hover:text-warn"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </form>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Opportunities & Verification */}
        <section aria-labelledby="admin-opps-heading">
          <h2
            id="admin-opps-heading"
            className="text-xl font-semibold tracking-tight text-sea"
          >
            {t.admin.oppsTitle}
          </h2>
          <p className="mt-1 text-sm text-muted">{t.admin.oppsSubtitle}</p>

          <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
            {opportunities.map((opp, idx) => (
              <li
                key={opp.id}
                className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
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
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                    <span>{opp.provider}</span>
                    <span>{t.opportunities.cityMap[opp.city] ?? opp.city}</span>
                    {opp.verified ? (
                      <span className="inline-flex items-center gap-1 font-medium text-verified-ink">
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.opportunities.verified}
                      </span>
                    ) : (
                      <span className="font-medium text-warn">
                        {t.opportunities.pending}
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <form
                    action={toggleOpportunityVerifiedAction.bind(
                      null,
                      opp.id,
                      !opp.verified,
                    )}
                  >
                    <button
                      type="submit"
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90 ${
                        opp.verified
                          ? "bg-frost text-muted"
                          : "bg-verified-soft text-verified-ink"
                      }`}
                    >
                      {opp.verified ? t.admin.unverifyBtn : t.admin.verifyBtn}
                    </button>
                  </form>
                  <form action={deleteOpportunityAction.bind(null, opp.id)}>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-full bg-warn-soft px-3 py-1.5 text-xs font-medium text-warn transition-opacity hover:opacity-90"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.admin.deleteBtn}
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* All Training Hour Logs */}
        <section aria-labelledby="admin-logs-heading">
          <h2
            id="admin-logs-heading"
            className="text-xl font-semibold tracking-tight text-sea"
          >
            {t.admin.hoursTitle}
          </h2>
          <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
            {logs.map((log, idx) => (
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
                      className="inline-flex items-center gap-1 rounded-full bg-verified-soft px-3 py-1.5 text-xs font-medium text-verified-ink hover:opacity-90"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.admin.approveBtn}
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
                      className="inline-flex items-center gap-1 rounded-full bg-warn-soft px-3 py-1.5 text-xs font-medium text-warn hover:opacity-90"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.admin.rejectBtn}
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* All Applications */}
        <section aria-labelledby="admin-apps-heading">
          <h2
            id="admin-apps-heading"
            className="text-xl font-semibold tracking-tight text-sea"
          >
            {t.admin.appsTitle}
          </h2>
          <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
            {applications.map((app, idx) => (
              <li
                key={app.id}
                className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                  idx > 0 ? "border-t border-line" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-sea">
                    {app.title}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {app.applicantName} ({app.applicantEmail}) · {app.date}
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
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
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
        </section>
      </div>
    </div>
  );
}
