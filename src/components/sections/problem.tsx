"use client";

import { GraduationCap } from "lucide-react";
import { Tooth } from "@/components/icons/tooth";
import { useI18n } from "@/components/language-provider";

export function Problem() {
  const { t } = useI18n();

  const sides = [
    { id: "for-trainees", icon: GraduationCap, ...t.problem.trainees },
    { id: "for-providers", icon: Tooth, ...t.problem.providers },
  ];

  return (
    <section
      id="for-providers"
      className="border-y border-line bg-frost scroll-mt-20"
      aria-labelledby="problem-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2
            id="problem-heading"
            className="text-3xl font-semibold tracking-tight text-sea sm:text-4xl"
          >
            {t.problem.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {t.problem.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {sides.map((side) => {
            const Icon = side.icon;
            return (
              <div
                key={side.id}
                className="rounded-2xl border border-line bg-surface p-7"
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-sea">
                  {side.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {side.intro}
                </p>
                <ul className="mt-5 space-y-3 border-t border-line pt-5">
                  {side.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-sea"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
