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
      className="inline-flex items-center gap-1.5 rounded-md border border-cyan/25 bg-bg-elevated/80 p-1.5 font-mono text-sm"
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
            className={`hit-target min-h-11 min-w-11 rounded-md px-3 transition ${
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
