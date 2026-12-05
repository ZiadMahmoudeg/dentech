import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl px-6 pb-20 lg:pb-28">
        <div className="relative overflow-hidden rounded-3xl bg-panel px-8 py-14 sm:px-12 lg:py-16">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 left-10 h-56 w-56 rounded-full bg-verified/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-2xl">
            <h2
              id="cta-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Your next training hour starts here.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Create a free account as a trainee or a provider. Students find
              seats; clinics and labs find hands — both leave with a record.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="btn btn-outline enter border-transparent bg-surface px-6 py-3.5 hover:bg-primary-soft" style={{ "--enter-delay": "120ms" } as CSSProperties}
              >
                Create free account
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/opportunities"
                className="btn enter border-white/25 bg-transparent px-6 py-3.5 text-white hover:border-white/60" style={{ "--enter-delay": "180ms" } as CSSProperties}
              >
                Browse opportunities
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
