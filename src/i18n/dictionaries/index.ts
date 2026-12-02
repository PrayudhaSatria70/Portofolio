import type { Dictionary, Locale } from "../types";
import en from "./en";
import id from "./id";
import ja from "./ja";
import zh from "./zh";

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  id,
  ja,
  zh,
};

export const locales: Locale[] = ["en", "id", "ja", "zh"];
