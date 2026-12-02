import { dictionaries } from "../src/i18n/dictionaries";
import type { Dictionary, Locale } from "../src/i18n/types";
import { featuredTechStack } from "../src/data/techStack";
import { profile, socials } from "../src/data/socials";

export type PortfolioPdfPayload = {
  locale: Locale;
  fullName: string;
  shortName: string;
  contactLine: string;
  location: string;
  links: {
    email: string;
    linkedin: string;
    github: string;
    instagram: string;
  };
  dict: Dictionary;
  techItems: Array<{ name: string; description: string }>;
};

const locales: Locale[] = ["en", "id", "ja", "zh"];

export function buildPortfolioPdfPayload(locale: Locale): PortfolioPdfPayload {
  const dict = dictionaries[locale];
  return {
    locale,
    fullName: profile.fullName,
    shortName: profile.shortName,
    contactLine: `${socials.phone} | ${socials.email}`,
    location: socials.location,
    links: {
      email: socials.email,
      linkedin: socials.linkedin,
      github: socials.githubProfile,
      instagram: socials.instagram,
    },
    dict,
    techItems: featuredTechStack.map((item) => ({
      name: item.name,
      description: dict.techStack.items[item.id as keyof typeof dict.techStack.items],
    })),
  };
}

export const portfolioPdfByLocale: Record<Locale, PortfolioPdfPayload> =
  Object.fromEntries(
    locales.map((locale) => [locale, buildPortfolioPdfPayload(locale)]),
  ) as Record<Locale, PortfolioPdfPayload>;
