import { BadgeCheck, Check } from "lucide-react";

const entries = [
  { day: "Mon 12 Feb", task: "Assisted restorations", hours: 6 },
  { day: "Wed 14 Feb", task: "Sterilization protocol", hours: 4 },
  { day: "Sat 17 Feb", task: "Chairside assist · extractions", hours: 2 },
];

const target = 160;
const logged = 124;
const percent = Math.round((logged / target) * 100);

export function HoursCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-6 shadow-[0_16px_48px_-24px_rgba(10,46,56,0.28)] ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-sea">Training log</p>
          <p className="mt-0.5 text-sm text-muted">
            Spring rotation · Smile Avenue Clinic
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-verified-soft px-2.5 py-1 text-xs font-medium text-verified-ink">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Verified
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <p className="text-sm text-muted">Hours toward certificate</p>
          <p className="text-sm font-semibold text-sea">
            {logged} / {target} h
          </p>
        </div>
        <div
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-frost"
          role="img"
          aria-label={`${percent}% of training hours completed`}
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          {percent}% complete · {target - logged} hours remaining
        </p>
      </div>

      <ul className="mt-5 divide-y divide-line border-t border-line">
        {entries.map((entry) => (
          <li
            key={entry.day}
            className="flex items-center gap-3 py-3 text-sm"
          >
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-verified-soft text-verified-ink"
              aria-hidden="true"
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium text-sea">
                {entry.task}
              </span>
              <span className="text-xs text-muted">{entry.day}</span>
            </span>
            <span className="shrink-0 font-medium text-sea">
              {entry.hours}h
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 rounded-lg bg-frost px-3 py-2.5 text-xs leading-relaxed text-muted">
        Approved by <span className="font-medium text-sea">Dr. Hind Hassan</span>{" "}
        · supervisor ID on file
      </p>
    </div>
  );
}
