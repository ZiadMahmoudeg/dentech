import { GraduationCap } from "lucide-react";
import { Tooth } from "@/components/icons/tooth";

const sides = [
  {
    id: "for-trainees",
    icon: GraduationCap,
    heading: "For trainees",
    intro:
      "You have the theory. What's missing is the chair, the bench, and someone to sign off on your hours.",
    points: [
      "Door-to-door rejections — clinics are too busy to take students on",
      "Observation-only visits that never become real practice",
      "No official record of the hours you actually put in",
    ],
  },
  {
    id: "for-providers",
    icon: Tooth,
    heading: "For providers",
    intro:
      "Your caseload doesn't wait, and a full-time hire isn't always the answer.",
    points: [
      "Daily pressure in the chair, the lab, or the CAD/CAM suite",
      "Hiring full-time is a cost and commitment you can't always take",
      "Screening reliable trainees eats time you don't have",
    ],
  },
];

export function Problem() {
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
            Two sides of the same gap.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Practical training is scarce for students and extra hands are
            scarce for clinics. DentTrain is where the two meet.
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
