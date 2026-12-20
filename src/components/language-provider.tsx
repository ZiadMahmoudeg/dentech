"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { dictionaries, type Dictionary, type Lang } from "@/lib/i18n";

type LanguageContextValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === "lang") {
      applyHtmlLang(getClientSnapshot());
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): Lang {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function getServerSnapshot(): Lang {
  return "en";
}

function applyHtmlLang(next: Lang) {
  document.documentElement.setAttribute("lang", next);
  document.documentElement.setAttribute("dir", next === "ar" ? "rtl" : "ltr");
}

function writeLang(next: Lang) {
  applyHtmlLang(next);
  try {
    localStorage.setItem("lang", next);
  } catch {
    // Ignore storage errors in restricted environments.
  }
  emitChange();
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const value: LanguageContextValue = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    t: dictionaries[lang] as Dictionary,
    setLang: writeLang,
    toggleLang: () => writeLang(lang === "en" ? "ar" : "en"),
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      dir: "ltr",
      t: dictionaries.en,
      setLang: () => {},
      toggleLang: () => {},
    };
  }
  return ctx;
}
