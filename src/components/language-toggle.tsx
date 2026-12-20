"use client";

import { Languages } from "lucide-react";
import { useI18n } from "./language-provider";

export function LanguageToggle() {
  const { t, toggleLang } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.nav.toggleLangAria}
      title={t.nav.toggleLangAria}
      className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold text-sea transition-colors hover:bg-frost"
    >
      <Languages className="h-4 w-4 text-primary" aria-hidden="true" />
      <span>{t.nav.toggleLang}</span>
    </button>
  );
}
