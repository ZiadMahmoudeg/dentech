import { ClipboardCheck, Search, ShieldCheck, UserCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    heading: "Find your spot",
    body: "Filter opportunities by track — clinical or prosthetics — city, schedule, and weekly hours.",
  },
  {
    icon: UserCheck,
    heading: "Apply and get accepted",
    body: "Send one application. The provider reviews your profile and confirms your seat.",
  },
  {
    icon: ClipboardCheck,
    heading: "Train and log hours",
    body: "Show up, do supervised work, and log each session. Your supervisor approves it.",
  },
  {
    icon: ShieldCheck,
    heading: "Get certified",
    body: "Once your hours are complete, the platform issues a verifiable completion certificate.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="max-w-2xl">
          <h2
            id="how-heading"
            className="text-3xl font-semibold tracking-tight text-sea sm:text-4xl"
          >
            From application to certificate.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Four steps, one record. Everything happens in the platform, so no
            hour goes undocumented.
          </p>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.heading} className="bg-surface p-7">
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-sea">
                  {step.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
