import type { SiteContent } from "@/types/content";
import { en } from "./en";
import { uk } from "./uk";

export const locales = ["uk", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uk";

const dictionaries: Record<Locale, SiteContent> = { uk, en };

export function getDictionary(locale: Locale): SiteContent {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
