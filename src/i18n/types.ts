export type Locale = "en" | "id" | "ja" | "zh";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    projects: string;
    howIWork: string;
    experience: string;
    about: string;
    contact: string;
  };
  hero: {
    signal: string;
    role: string;
    summary: string;
    downloadCv: string;
    cvEn: string;
    cvId: string;
    cvJa: string;
    cvZh: string;
    downloadPortfolio: string;
    portfolioPdf: string;
    portfolioEn: string;
    portfolioId: string;
    portfolioJa: string;
    portfolioZh: string;
    scroll: string;
  };
  techStack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Record<
      | "html"
      | "css"
      | "javascript"
      | "react"
      | "vite"
      | "nextjs"
      | "nestjs"
      | "tailwind"
      | "python"
      | "sqlite"
      | "sql"
      | "postgres"
      | "linux"
      | "ubuntu"
      | "docker"
      | "burpsuite"
      | "n8n"
      | "networking",
      string
    >;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featured: string;
    github: string;
    viewRepo: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      tags: string[];
      href?: string;
      featured?: boolean;
    }>;
  };
  howIWork: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepsTitle: string;
    steps: Array<{ title: string; description: string }>;
    personalityTitle: string;
    mbtiLabel: string;
    mbtiValue: string;
    mbtiText: string;
    oceanTitle: string;
    ocean: Array<{ label: string; value: string; note: string }>;
    riasecTitle: string;
    riasecText: string;
    hardSkillsTitle: string;
    hardSkills: string[];
    softSkillsTitle: string;
    softSkills: string[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    workTitle: string;
    leadershipTitle: string;
    work: Array<{
      company: string;
      role: string;
      period: string;
      location: string;
      bullets: string[];
    }>;
    leadership: Array<{
      org: string;
      role: string;
      period: string;
      bullets: string[];
    }>;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bio: string[];
    educationTitle: string;
    education: Array<{ school: string; period: string; detail?: string }>;
    careerTitle: string;
    careerText: string;
    valuesTitle: string;
    values: string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    email: string;
    location: string;
    status: string;
    availability: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    text: string;
    email: string;
    linkedin: string;
    instagram: string;
    github: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
};
