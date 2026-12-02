"use client";

import { ContentCard } from "@/components/ContentCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

export function HowIWork() {
  const { t } = useLanguage();

  return (
    <section id="how-i-work" className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow={t.howIWork.eyebrow}
        title={t.howIWork.title}
        subtitle={t.howIWork.subtitle}
      />

      <h3 className="text-scrim mb-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
        {t.howIWork.stepsTitle}
      </h3>
      <div className="relative mb-10 grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4">
        <div className="pointer-events-none absolute top-8 right-4 left-4 hidden h-px bg-gradient-to-r from-cyan/10 via-cyan/50 to-cyan/10 md:block" />
        {t.howIWork.steps.map((step, index) => (
          <ContentCard key={step.title} delay={index * 0.08} className="relative">
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan/40 bg-cyan/10 font-mono text-xs text-cyan">
                0{index + 1}
              </span>
              <h4 className="text-base font-semibold text-text sm:text-lg">{step.title}</h4>
            </div>
            <p className="text-sm leading-relaxed break-words text-muted">{step.description}</p>
          </ContentCard>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <ContentCard>
          <h3 className="text-xl font-semibold text-text">
            {t.howIWork.personalityTitle}
          </h3>
          <p className="mt-4 font-mono text-xs tracking-widest text-cyan uppercase">
            {t.howIWork.mbtiLabel}
          </p>
          <p className="mt-1 text-lg text-text">{t.howIWork.mbtiValue}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t.howIWork.mbtiText}
          </p>

          <p className="mt-6 font-mono text-xs tracking-widest text-cyan uppercase">
            {t.howIWork.oceanTitle}
          </p>
          <div className="mt-3 space-y-3">
            {t.howIWork.ocean.map((item) => (
              <div key={item.label} className="rounded-lg border border-line/70 bg-bg/40 p-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-text">{item.label}</span>
                  <span className="font-mono text-sm text-cyan">{item.value}</span>
                </div>
                <p className="mt-1 text-xs text-muted">{item.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 font-mono text-xs tracking-widest text-cyan uppercase">
            {t.howIWork.riasecTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {t.howIWork.riasecText}
          </p>
        </ContentCard>

        <div className="grid gap-5">
          <ContentCard delay={0.1}>
            <h3 className="text-lg font-semibold text-text">
              {t.howIWork.hardSkillsTitle}
            </h3>
            <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {t.howIWork.hardSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-cyan/20 bg-cyan/10 px-2.5 py-1 font-mono text-[11px] text-cyan sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </ContentCard>
          <ContentCard delay={0.15}>
            <h3 className="text-lg font-semibold text-text">
              {t.howIWork.softSkillsTitle}
            </h3>
            <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {t.howIWork.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-line bg-bg/50 px-2.5 py-1 font-mono text-[11px] text-signal sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </ContentCard>
        </div>
      </div>
    </section>
  );
}
