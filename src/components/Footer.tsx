"use client";

import { profile, socials } from "@/data/socials";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/80 bg-bg/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="text-sm font-medium text-text">{profile.fullName}</p>
          <p className="mt-1 text-xs text-muted">
            © {year} · {t.footer.rights}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <a href={socials.emailHref} className="hover:text-cyan">
            Email
          </a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan">
            LinkedIn
          </a>
          <a href={socials.instagram} target="_blank" rel="noreferrer" className="hover:text-cyan">
            Instagram
          </a>
          <a href={socials.githubProfile} target="_blank" rel="noreferrer" className="hover:text-cyan">
            GitHub
          </a>
          <span className="text-line">|</span>
          <span>{t.footer.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
