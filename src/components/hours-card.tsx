"use client";

import { useActionState } from "react";
import { BadgeCheck, Check, Clock, Plus, Trash2, X } from "lucide-react";
import { useI18n } from "./language-provider";
import type { DynamicTrainingLog, LogStatus } from "@/lib/entities";
import {
  addTrainingLogAction,
  deleteTrainingLogAction,
} from "@/lib/entity-actions";

const target = 160;

export function HoursCard({
  className = "",
  logs,
  interactive = false,
  baseHours = 112,
}: {
  className?: string;
  logs?: DynamicTrainingLog[];
  interactive?: boolean;
  baseHours?: number;
}) {
  const { t } = useI18n();
  const [state, formAction, pending] = useActionState(addTrainingLogAction, null);

  const items: Array<{
    id?: string;
    day: string;
    task: string;
    hours: number;
    status: LogStatus;
    reviewedBy?: string | null;
  }> =
    logs ??
    t.hoursCard.defaultEntries.map((entry) => ({
      ...entry,
      status: "Approved" as LogStatus,
      reviewedBy: t.hoursCard.supervisorName,
    }));

  const approvedHours = items
    .filter((item) => item.status === "Approved")
    .reduce((sum, item) => sum + item.hours, 0);
  const pendingHours = items
    .filter((item) => item.status === "Pending")
    .reduce((sum, item) => sum + item.hours, 0);

  const logged = logs ? Math.min(target, baseHours + approvedHours) : 124;
  const percent = Math.min(100, Math.round((logged / target) * 100));

  function statusBadge(status: LogStatus) {
    if (status === "Approved") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-verified-soft px-2 py-0.5 text-[11px] font-medium text-verified-ink">
          <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
          {t.hoursCard.approvedBadge}
        </span>
      );
    }
    if (status === "Rejected") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-warn-soft px-2 py-0.5 text-[11px] font-medium text-warn">
          <X className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
          {t.hoursCard.rejectedBadge}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-frost px-2 py-0.5 text-[11px] font-medium text-muted">
        <Clock className="h-2.5 w-2.5" aria-hidden="true" />
        {t.hoursCard.pendingBadge}
      </span>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-6 shadow-[0_16px_48px_-24px_rgba(10,46,56,0.28)] ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-sea">{t.hoursCard.title}</p>
          <p className="mt-0.5 text-sm text-muted">{t.hoursCard.rotation}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-verified-soft px-2.5 py-1 text-xs font-medium text-verified-ink">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {t.hoursCard.verified}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <p className="text-sm text-muted">{t.hoursCard.hoursToward}</p>
          <p className="text-sm font-semibold text-sea">
            {logged} / {target} h
          </p>
        </div>
        <div
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-frost"
          role="img"
          aria-label={`${percent}${t.hoursCard.completeSuffix}`}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          {percent}
          {t.hoursCard.completeSuffix} · {Math.max(0, target - logged)}{" "}
          {t.hoursCard.hoursRemaining}
        </p>
        {pendingHours > 0 && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-warn-soft px-2.5 py-1 text-xs font-medium text-warn">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {pendingHours} {t.hoursCard.pendingHoursNote}
          </p>
        )}
      </div>

      {items.length === 0 ? (
        <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
          {t.hoursCard.emptyLogs}
        </p>
      ) : (
        <ul className="mt-5 divide-y divide-line border-t border-line">
          {items.map((entry, idx) => (
            <li
              key={entry.id ?? `${entry.day}-${idx}`}
              className="flex items-start gap-3 py-3 text-sm"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  entry.status === "Approved"
                    ? "bg-verified-soft text-verified-ink"
                    : entry.status === "Rejected"
                      ? "bg-warn-soft text-warn"
                      : "bg-frost text-muted"
                }`}
                aria-hidden="true"
              >
                {entry.status === "Approved" ? (
                  <Check className="h-3 w-3" strokeWidth={3} />
                ) : entry.status === "Rejected" ? (
                  <X className="h-3 w-3" strokeWidth={3} />
                ) : (
                  <Clock className="h-3 w-3" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-sea">
                  {entry.task}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span>{entry.day}</span>
                  {statusBadge(entry.status)}
                </span>
                {entry.reviewedBy && entry.status !== "Pending" && (
                  <span className="mt-1 block text-[11px] text-muted">
                    {t.hoursCard.reviewedByPrefix} {entry.reviewedBy}
                  </span>
                )}
              </span>
              <span className="shrink-0 font-medium text-sea">
                {entry.hours}h
              </span>
              {interactive && entry.id && (
                <form action={deleteTrainingLogAction.bind(null, entry.id)}>
                  <button
                    type="submit"
                    aria-label={t.hoursCard.deleteAria}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-warn-soft hover:text-warn"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}

      {interactive && (
        <form action={formAction} className="mt-4 border-t border-line pt-4">
          <p className="text-xs font-semibold text-sea">{t.hoursCard.addTitle}</p>
          <div className="mt-2 flex gap-2">
            <input
              name="task"
              type="text"
              required
              placeholder={t.hoursCard.taskPlaceholder}
              className="min-w-0 flex-1 rounded-lg border border-line bg-ice px-3 py-2 text-xs text-sea placeholder:text-muted focus:border-primary focus:outline-none"
            />
            <input
              name="hours"
              type="number"
              min={1}
              max={24}
              defaultValue={2}
              required
              placeholder={t.hoursCard.hoursPlaceholder}
              className="w-16 rounded-lg border border-line bg-ice px-2.5 py-2 text-xs text-sea focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={pending}
              className="btn btn-primary shrink-0 px-3 py-2 text-xs"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {pending ? t.hoursCard.addingBtn : t.hoursCard.addBtn}
            </button>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            {t.hoursCard.reviewNotice}
          </p>
          {state?.error && (
            <p role="alert" className="mt-2 text-xs font-medium text-warn">
              {state.error}
            </p>
          )}
          {state?.success && (
            <p
              role="status"
              className="mt-2 text-xs font-medium text-verified-ink"
            >
              {t.hoursCard.submittedNotice}
            </p>
          )}
        </form>
      )}

      <p className="mt-4 rounded-lg bg-frost px-3 py-2.5 text-xs leading-relaxed text-muted">
        {t.hoursCard.approvedBy}{" "}
        <span className="font-medium text-sea">{t.hoursCard.supervisorName}</span>{" "}
        {t.hoursCard.supervisorMeta}
      </p>
    </div>
  );
}
