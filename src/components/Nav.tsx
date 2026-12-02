"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { profile } from "@/data/socials";
import { useLanguage } from "@/i18n/LanguageProvider";

const sectionIds = [
  "projects",
  "how-i-work",
  "experience",
  "about",
  "contact",
] as const;

export function Nav() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<(typeof sectionIds)[number] | "top">("top");

  const labels = {
    projects: t.nav.projects,
    "how-i-work": t.nav.howIWork,
    experience: t.nav.experience,
    about: t.nav.about,
    contact: t.nav.contact,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const ratios = new Map<string, number>();

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          let best: (typeof sectionIds)[number] | "top" = "top";
          let bestRatio = 0;
          for (const sectionId of sectionIds) {
            const ratio = ratios.get(sectionId) ?? 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = sectionId;
            }
          }
          setActiveId(bestRatio > 0.12 ? best : "top");
        },
        { threshold: [0.12, 0.35, 0.6] },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled
          ? "border-line/80 bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3 md:px-6">
        <a
          href="#top"
          className="group hit-target inline-flex min-h-11 min-w-0 items-center gap-2 rounded-md px-1 sm:gap-3"
        >
          <BrandMark className="h-9 w-9 shrink-0 transition group-hover:drop-shadow-[0_0_12px_rgba(56,189,248,0.45)] sm:h-10 sm:w-10" />
          <span className="hidden truncate text-sm font-medium tracking-wide text-text group-hover:text-cyan sm:inline">
            {profile.shortName}
          </span>
        </a>

        <nav className="hidden items-center gap-2 lg:flex">
          {sectionIds.map((id) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`hit-target inline-flex min-h-11 items-center rounded-md px-4 text-sm transition ${
                  isActive
                    ? "bg-cyan/15 text-cyan"
                    : "text-muted hover:bg-white/5 hover:text-text"
                }`}
              >
                {labels[id]}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            className="hit-target inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted sm:h-11 sm:w-11 lg:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="font-mono text-[10px] sm:text-xs">{open ? "CLS" : "MENU"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line/70 bg-bg/95 px-4 py-3 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="hit-target inline-flex min-h-11 items-center rounded-md px-4 text-sm text-muted hover:bg-white/5 hover:text-text"
              >
                {labels[id]}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
