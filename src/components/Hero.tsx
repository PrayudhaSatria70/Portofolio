"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TechMarquee } from "@/components/TechMarquee";
import { cvFiles, portfolioPdfFiles, profile } from "@/data/socials";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Locale } from "@/i18n/types";

const locales: Locale[] = ["en", "id", "ja", "zh"];

export function Hero() {
  const { t, locale } = useLanguage();

  const cvLabels: Record<Locale, string> = {
    en: t.hero.cvEn,
    id: t.hero.cvId,
    ja: t.hero.cvJa,
    zh: t.hero.cvZh,
  };

  const portfolioLabels: Record<Locale, string> = {
    en: t.hero.portfolioEn,
    id: t.hero.portfolioId,
    ja: t.hero.portfolioJa,
    zh: t.hero.portfolioZh,
  };

  return (
    <section
      id="top"
      className="relative flex flex-col justify-center py-12 sm:py-16 md:min-h-[calc(100vh-4rem)] md:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-scrim-block order-2 lg:order-1"
        >
          <p className="mb-4 font-mono text-[10px] tracking-[0.22em] text-cyan uppercase sm:text-xs sm:tracking-[0.24em]">
            {t.hero.signal}
          </p>
          <h1 className="text-3xl leading-tight font-semibold tracking-tight text-text sm:text-5xl md:text-6xl">
            {profile.fullName}
          </h1>
          <p className="mt-3 font-mono text-xs text-signal sm:mt-4 sm:text-sm md:text-base">
            {t.hero.role}
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-base md:text-lg">
            {t.hero.summary}
          </p>

          <div className="mt-7 sm:mt-8">
            <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:text-xs">
              {t.hero.downloadCv}
            </p>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <a
                href={cvFiles[locale]}
                download
                className="hit-target inline-flex min-h-12 w-full items-center justify-center rounded-md border border-cyan/45 bg-cyan/20 px-6 text-base font-semibold text-cyan transition hover:bg-cyan/30 sm:w-auto sm:justify-start"
              >
                {cvLabels[locale]}
              </a>
              <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                {locales.map((code) => (
                  <a
                    key={`cv-${code}`}
                    href={cvFiles[code]}
                    download
                    className="hit-target inline-flex min-h-10 items-center justify-center rounded-md border border-line bg-panel px-2 text-xs font-medium text-text transition hover:border-cyan/30 hover:text-cyan sm:min-h-11 sm:px-5 sm:text-sm"
                  >
                    {cvLabels[code]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 sm:mt-6">
            <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:text-xs">
              {t.hero.downloadPortfolio}
            </p>
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <a
                href={portfolioPdfFiles[locale]}
                download
                className="hit-target inline-flex min-h-12 w-full items-center justify-center rounded-md border border-cyan/45 bg-cyan/20 px-6 text-base font-semibold text-cyan transition hover:bg-cyan/30 sm:w-auto sm:justify-start"
              >
                {t.hero.portfolioPdf}
              </a>
              <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                {locales.map((code) => (
                  <a
                    key={`pdf-${code}`}
                    href={portfolioPdfFiles[code]}
                    download
                    className="hit-target inline-flex min-h-10 items-center justify-center rounded-md border border-line bg-panel px-2 text-xs font-medium text-text transition hover:border-cyan/30 hover:text-cyan sm:min-h-11 sm:px-5 sm:text-sm"
                  >
                    {portfolioLabels[code]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="order-1 lg:order-2"
        >
          <div className="relative mx-auto w-full max-w-xs sm:max-w-md">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan/25 via-transparent to-signal/20 blur-2xl" />
            <div className="terminal-border relative overflow-hidden rounded-[1.6rem] bg-bg-elevated">
              <div className="flex items-center gap-2 border-b border-line/70 px-4 py-2 font-mono text-[10px] tracking-widest text-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-cyan/80" />
                profile.jpg // authenticated
              </div>
              <Image
                src={profile.image}
                alt={profile.fullName}
                width={720}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-6xl px-4 sm:mt-12 md:px-6">
        <p className="text-scrim font-mono text-[10px] tracking-[0.2em] text-muted uppercase sm:text-xs">
          {t.hero.scroll}
        </p>
      </div>
      <div className="mt-4 w-full overflow-hidden">
        <TechMarquee />
      </div>
    </section>
  );
}
