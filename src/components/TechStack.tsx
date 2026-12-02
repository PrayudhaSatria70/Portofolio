"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { ContentCard } from "@/components/ContentCard";
import { featuredTechStack, techIconUrl, type TechStackItem } from "@/data/techStack";
import { useLanguage } from "@/i18n/LanguageProvider";

function FallbackGlyph({ item }: { item: TechStackItem }) {
  const label =
    item.id === "sql" ? "SQL" : item.id === "burpsuite" ? "BURP" : item.name.slice(0, 2).toUpperCase();
  return (
    <span
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-bg font-mono text-[10px] font-semibold tracking-wide"
      style={{ color: `#${item.color}`, borderColor: `color-mix(in oklab, #${item.color} 45%, transparent)` }}
    >
      {label}
    </span>
  );
}

export function TechStack() {
  const { t } = useLanguage();

  return (
    <section id="tech-stack" className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <SectionHeading
        eyebrow={t.techStack.eyebrow}
        title={t.techStack.title}
        subtitle={t.techStack.subtitle}
      />

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {featuredTechStack.map((item, index) => {
          const iconUrl = techIconUrl(item);
          const description = t.techStack.items[item.id as keyof typeof t.techStack.items];

          return (
            <ContentCard key={item.id} delay={index * 0.03}>
              <div className="flex min-w-0 items-start gap-3">
                <div
                  className={`mt-0.5 flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-line/80 ${
                    item.localIcon
                      ? "h-12 w-[4.5rem] bg-white p-1"
                      : "h-10 w-10 bg-bg/60 p-1.5"
                  }`}
                >
                  {iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={iconUrl}
                      alt=""
                      width={item.localIcon ? 64 : 28}
                      height={item.localIcon ? 40 : 28}
                      className={
                        item.localIcon
                          ? "h-10 w-full object-contain"
                          : "h-7 w-7 object-contain"
                      }
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <FallbackGlyph item={item} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold break-words text-text sm:text-base">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed break-words text-muted">
                    {description}
                  </p>
                </div>
              </div>
            </ContentCard>
          );
        })}
      </div>
    </section>
  );
}
