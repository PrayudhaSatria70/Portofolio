"use client";

import { ContentCard } from "@/components/ContentCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        subtitle={t.projects.subtitle}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {t.projects.items.map((item, index) => (
          <ContentCard key={item.id} delay={index * 0.05}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {item.featured ? (
                <span className="rounded border border-cyan/30 bg-cyan/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-cyan uppercase">
                  {t.projects.featured}
                </span>
              ) : (
                <span className="rounded border border-line px-2 py-0.5 font-mono text-[10px] tracking-wider text-muted uppercase">
                  {t.projects.github}
                </span>
              )}
            </div>
            <h3 className="text-xl font-semibold text-text">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line/80 bg-bg/50 px-2.5 py-1 font-mono text-[11px] text-signal"
                >
                  {tag}
                </span>
              ))}
            </div>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono text-xs tracking-wide text-cyan hover:underline"
              >
                {t.projects.viewRepo} →
              </a>
            ) : null}
          </ContentCard>
        ))}
      </div>
    </section>
  );
}
