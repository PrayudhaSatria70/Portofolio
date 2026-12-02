"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TechMarquee } from "@/components/TechMarquee";
import { cvFiles, profile } from "@/data/socials";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center py-16 md:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-scrim-block order-2 lg:order-1"
        >
          <p className="mb-4 font-mono text-xs tracking-[0.24em] text-cyan uppercase">
            {t.hero.signal}
          </p>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-text sm:text-5xl md:text-6xl">
            {profile.fullName}
          </h1>
          <p className="mt-4 font-mono text-sm text-signal md:text-base">
            {t.hero.role}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {t.hero.summary}
          </p>

          <div className="mt-8">
            <p className="mb-3 font-mono text-xs tracking-[0.18em] text-muted uppercase">
              {t.hero.downloadCv}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={cvFiles.en}
                download
                className="hit-target inline-flex min-h-12 items-center rounded-md border border-cyan/45 bg-cyan/20 px-6 text-base font-semibold text-cyan transition hover:bg-cyan/30"
              >
                {t.hero.cvEn}
              </a>
              <a
                href={cvFiles.id}
                download
                className="hit-target inline-flex min-h-11 items-center rounded-md border border-line bg-panel px-5 text-sm font-medium text-text transition hover:border-cyan/30 hover:text-cyan"
              >
                {t.hero.cvId}
              </a>
              <a
                href={cvFiles.ja}
                download
                className="hit-target inline-flex min-h-11 items-center rounded-md border border-line bg-panel px-5 text-sm font-medium text-text transition hover:border-cyan/30 hover:text-cyan"
              >
                {t.hero.cvJa}
              </a>
              <a
                href={cvFiles.zh}
                download
                className="hit-target inline-flex min-h-11 items-center rounded-md border border-line bg-panel px-5 text-sm font-medium text-text transition hover:border-cyan/30 hover:text-cyan"
              >
                {t.hero.cvZh}
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="order-1 lg:order-2"
        >
          <div className="relative mx-auto w-full max-w-md">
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

      <div className="mx-auto mt-12 w-full max-w-6xl px-4 md:px-6">
        <p className="text-scrim font-mono text-xs tracking-[0.2em] text-muted uppercase">
          {t.hero.scroll}
        </p>
      </div>
      <div className="mt-4 w-full">
        <TechMarquee />
      </div>
    </section>
  );
}
