"use client";

import { ContentCard } from "@/components/ContentCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow={t.experience.eyebrow}
        title={t.experience.title}
        subtitle={t.experience.subtitle}
      />

      <h3 className="text-scrim mb-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
        {t.experience.workTitle}
      </h3>
      <div className="relative mb-12 space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-cyan/50 before:via-line before:to-transparent md:before:left-[15px]">
        {t.experience.work.map((job, index) => (
          <div key={`${job.company}-${job.period}`} className="relative pl-10 md:pl-12">
            <span className="absolute top-6 left-1 h-3 w-3 rounded-full border border-cyan bg-bg shadow-[0_0_12px_rgba(45,226,197,0.55)] md:left-2" />
            <ContentCard delay={index * 0.04}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-semibold text-text">{job.company}</h4>
                  <p className="mt-1 text-sm text-signal">{job.role}</p>
                </div>
                <div className="text-right font-mono text-xs text-muted">
                  <p>{job.period}</p>
                  <p>{job.location}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm leading-relaxed text-muted">
                    <span className="mr-2 text-cyan">›</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </ContentCard>
          </div>
        ))}
      </div>

      <h3 className="text-scrim mb-4 font-mono text-xs tracking-[0.2em] text-muted uppercase">
        {t.experience.leadershipTitle}
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {t.experience.leadership.map((item, index) => (
          <ContentCard key={item.org} delay={index * 0.06}>
            <h4 className="text-lg font-semibold text-text">{item.org}</h4>
            <p className="mt-1 text-sm text-signal">{item.role}</p>
            <p className="mt-1 font-mono text-xs text-muted">{item.period}</p>
            <ul className="mt-3 space-y-2">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="text-sm text-muted">
                  <span className="mr-2 text-cyan">›</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </ContentCard>
        ))}
      </div>
    </section>
  );
}
