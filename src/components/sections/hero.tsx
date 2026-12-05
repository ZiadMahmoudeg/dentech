import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { HoursCard } from "@/components/hours-card";
import { stats } from "@/lib/mock-data";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="btn btn-ghost enter gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-muted">
            <span
              className="h-1.5 w-1.5 rounded-full bg-verified"
              aria-hidden="true"
            />
            For dentistry &amp; prosthetics students
          </p>

          <h1 className="enter mt-5 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-sea sm:text-5xl lg:text-[3.4rem]" style={{ "--enter-delay": "80ms" } as CSSProperties}>
            Supervised dental training, documented hour by hour.
          </h1>

          <p className="enter mt-5 max-w-xl text-lg leading-relaxed text-muted" style={{ "--enter-delay": "160ms" } as CSSProperties}>
            DentTrain connects students and graduates with clinics and labs that
            have real work to share — then turns every shift into verified
            hours toward your completion certificate.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/opportunities"
              className="btn btn-primary enter px-6 py-3.5" style={{ "--enter-delay": "260ms" } as CSSProperties}
            >
              Browse opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/register"
              className="btn btn-outline enter px-6 py-3.5" style={{ "--enter-delay": "320ms" } as CSSProperties}
            >
              Post a training spot
            </Link>
          </div>

          <dl className="enter mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6" style={{ "--enter-delay": "380ms" } as CSSProperties}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="order-2 text-xs leading-snug text-muted">
                  {stat.label}
                </dt>
                <dd className="order-1 text-2xl font-semibold tracking-tight text-sea">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-6 rounded-[2rem] bg-primary-soft/60 blur-2xl"
            aria-hidden="true"
          />
          <HoursCard className="relative" />
          <div className="relative -mt-4 ml-auto mr-4 hidden w-56 rounded-xl border border-line bg-surface p-4 shadow-[0_12px_32px_-18px_rgba(10,46,56,0.3)] sm:block">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-sea">
                  New spot · Cairo
                </p>
                <p className="truncate text-xs text-muted">
                  Chairside training · 12 h/week
                </p>
              </div>
            </div>
            <p className="mt-2.5 flex items-center gap-1 text-xs text-muted">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Smile Avenue Dental Clinic
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
