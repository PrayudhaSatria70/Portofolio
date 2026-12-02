"use client";

import { locales } from "@/i18n/dictionaries";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Locale } from "@/i18n/types";

const labels: Record<Locale, string> = {
  en: "EN",
  id: "ID",
  ja: "JA",
  zh: "ZH",
};

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-md border border-cyan/25 bg-bg-elevated/80 p-1 font-mono text-xs sm:gap-1.5 sm:p-1.5 sm:text-sm"
      role="group"
      aria-label="Language"
    >
      {locales.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            className={`hit-target min-h-9 min-w-9 rounded-md px-2 transition sm:min-h-11 sm:min-w-11 sm:px-3 ${
              active
                ? "bg-cyan/20 text-cyan"
                : "text-muted hover:bg-white/5 hover:text-text"
            }`}
          >
            {labels[code]}
          </button>
        );
      })}
    </div>
  );
}
