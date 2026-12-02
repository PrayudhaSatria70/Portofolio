"use client";

import { ContentCard } from "@/components/ContentCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.subtitle}
      />

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <ContentCard>
          <div className="space-y-4">
            {t.about.bio.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-muted md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-8">
            <h3 className="font-mono text-xs tracking-[0.2em] text-cyan uppercase">
              {t.about.careerTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              {t.about.careerText}
            </p>
          </div>
        </ContentCard>

        <div className="space-y-5">
          <ContentCard delay={0.08}>
            <h3 className="text-lg font-semibold text-text">{t.about.educationTitle}</h3>
            <ul className="mt-4 space-y-3">
              {t.about.education.map((item) => (
                <li
                  key={item.school}
                  className="border-b border-line/60 pb-3 last:border-none last:pb-0"
                >
                  <p className="text-sm font-medium text-text">{item.school}</p>
                  {item.detail ? (
                    <p className="text-xs text-signal">{item.detail}</p>
                  ) : null}
                  <p className="font-mono text-xs text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </ContentCard>

          <ContentCard delay={0.12}>
            <h3 className="text-lg font-semibold text-text">{t.about.valuesTitle}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {t.about.values.map((value) => (
                <span
                  key={value}
                  className="rounded-md border border-line bg-bg/40 px-3 py-1.5 text-xs text-muted"
                >
                  {value}
                </span>
              ))}
            </div>
          </ContentCard>
        </div>
      </div>
    </section>
  );
}
