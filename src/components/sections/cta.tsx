"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/components/language-provider";

export function Cta() {
  const { t } = useI18n();

  return (
    <section aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl px-6 pb-20 lg:pb-28">
        <div className="relative overflow-hidden rounded-3xl bg-panel px-8 py-14 sm:px-12 lg:py-16">
          <div
            className="pointer-events-none absolute -end-20 -top-24 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 start-10 h-56 w-56 rounded-full bg-verified/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-2xl">
            <h2
              id="cta-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              {t.cta.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              {t.cta.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="btn btn-outline enter border-transparent bg-surface px-6 py-3.5 hover:bg-primary-soft"
                style={{ "--enter-delay": "120ms" } as CSSProperties}
              >
                {t.cta.createBtn}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href="/opportunities"
                className="btn enter border-white/25 bg-transparent px-6 py-3.5 text-white hover:border-white/60"
                style={{ "--enter-delay": "180ms" } as CSSProperties}
              >
                {t.cta.browseBtn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
