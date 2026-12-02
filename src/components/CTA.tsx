"use client";

import { motion } from "framer-motion";
import { socials } from "@/data/socials";
import { useLanguage } from "@/i18n/LanguageProvider";

export function CTA() {
  const { t } = useLanguage();

  const secondaryActions = [
    { label: t.cta.linkedin, href: socials.linkedin },
    { label: t.cta.github, href: socials.github },
    { label: t.cta.instagram, href: socials.instagram },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-2xl border border-cyan/25 bg-gradient-to-br from-panel via-bg-elevated to-bg p-8 md:p-12"
      >
        <div className="pointer-events-none absolute inset-0 map-grid opacity-30" />
        <div className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-cyan/15 blur-3xl" />

        <div className="relative max-w-3xl">
          <p className="font-mono text-xs tracking-[0.22em] text-cyan uppercase">
            {t.cta.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text md:text-4xl">
            {t.cta.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            {t.cta.text}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={socials.emailHref}
              className="hit-target inline-flex min-h-12 items-center justify-center rounded-md border border-cyan/45 bg-cyan/20 px-7 text-base font-semibold text-cyan transition hover:bg-cyan/30"
            >
              {t.cta.email}
            </a>
            <div className="flex flex-wrap gap-3">
              {secondaryActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hit-target inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-panel px-5 text-sm font-medium text-text transition hover:border-cyan/30 hover:text-cyan"
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
