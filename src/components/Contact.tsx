"use client";

import { ContentCard } from "@/components/ContentCard";
import { SectionHeading } from "@/components/SectionHeading";
import { socials } from "@/data/socials";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <ContentCard>
          <p className="font-mono text-xs tracking-widest text-cyan uppercase">
            {t.contact.email}
          </p>
          <a
            href={socials.emailHref}
            className="mt-3 block break-all text-sm text-text hover:text-cyan"
          >
            {socials.email}
          </a>
        </ContentCard>
        <ContentCard delay={0.06}>
          <p className="font-mono text-xs tracking-widest text-cyan uppercase">
            {t.contact.location}
          </p>
          <p className="mt-3 text-sm text-text">{socials.location}</p>
        </ContentCard>
        <ContentCard delay={0.1}>
          <p className="font-mono text-xs tracking-widest text-cyan uppercase">
            {t.contact.status}
          </p>
          <p className="mt-3 text-sm text-muted">{t.contact.availability}</p>
        </ContentCard>
      </div>
    </section>
  );
}
