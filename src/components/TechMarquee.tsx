"use client";

import { techStack } from "@/data/techStack";

export function TechMarquee() {
  const items = [...techStack, ...techStack];

  return (
    <div className="relative mt-6 w-full overflow-hidden border-y border-cyan/15 bg-bg-elevated/40 py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent" />

      <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-mono text-xs tracking-[0.18em] text-muted uppercase md:text-sm">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="inline-flex items-center gap-8">
            <span className="text-cyan/80">{item}</span>
            <span className="text-cyan/30" aria-hidden>
              {"//"}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
