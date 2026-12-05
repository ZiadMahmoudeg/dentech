"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { testimonials } from "@/lib/mock-data";

const INTERVAL_MS = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const count = testimonials.length;
  const active = testimonials[index];

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shouldRotate = !paused && !hovering && !reduceMotion;

  useEffect(() => {
    if (!shouldRotate) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldRotate, count]);

  useEffect(() => {
    function handleFocusIn(event: FocusEvent) {
      if (containerRef.current?.contains(event.target as Node)) {
        setHovering(true);
      }
    }
    function handleFocusOut(event: FocusEvent) {
      if (containerRef.current?.contains(event.target as Node)) {
        setHovering(false);
      }
    }
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  function goTo(next: number) {
    setIndex((next + count) % count);
  }

  return (
    <section aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2
              id="testimonials-heading"
              className="text-3xl font-semibold tracking-tight text-sea sm:text-4xl"
            >
              Both sides, in their own words.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Trainees who found seats, and providers who found reliable hands.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-sea transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-sea transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Resume rotation" : "Pause rotation"}
              aria-pressed={paused}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-sea transition-colors hover:border-primary hover:text-primary"
            >
              {paused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="mt-10 rounded-2xl border border-line bg-surface p-8 sm:p-10"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          <p
            role="status"
            aria-live="polite"
            className="sr-only"
          >{`Testimonial ${index + 1} of ${count}: ${active.name}, ${active.role}`}</p>

          <Quote
            className="h-8 w-8 text-primary/40"
            aria-hidden="true"
          />

          <blockquote>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-sea sm:text-xl">
              “{active.quote}”
            </p>
            <footer className="mt-6 flex items-center gap-4">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary"
                aria-hidden="true"
              >
                {active.initials}
              </span>
              <div>
                <cite className="block not-italic text-sm font-semibold text-sea">
                  {active.name}
                </cite>
                <p className="text-sm text-muted">
                  {active.role} · {active.location}
                </p>
              </div>
            </footer>
          </blockquote>

          <div className="mt-8 flex items-center gap-2 border-t border-line pt-5">
            {testimonials.map((testimonial, i) => (
              <button
                key={testimonial.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}: ${testimonial.name}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-primary" : "w-2 bg-line hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
