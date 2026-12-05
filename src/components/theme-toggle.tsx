"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";

function applyTheme(theme: string) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // localStorage may be unavailable — the theme still applies for this load.
  }
}

export function ThemeToggle() {
  // In development, React's Strict Mode remount resets attributes it manages
  // on <html>, clearing the one the inline pre-paint script set. Re-apply the
  // stored preference (or the system one) before paint. No-op in production.
  useLayoutEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("theme");
    } catch {
      // Ignore — fall back to the system preference below.
    }
    if (stored !== "dark" && stored !== "light") {
      stored = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    document.documentElement.setAttribute("data-theme", stored);
  }, []);

  function toggle() {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    applyTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="flex h-10 w-10 items-center justify-center rounded-lg text-sea transition-colors hover:bg-frost"
    >
      {/* CSS-driven so every instance stays in sync with <html> instantly */}
      <Sun className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden h-5 w-5 dark:block" aria-hidden="true" />
    </button>
  );
}
