import { en } from "./en";
import { id } from "./id";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale, Note, Post } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, id };

export const locales: Locale[] = ["en", "id"];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
