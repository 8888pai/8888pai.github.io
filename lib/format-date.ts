import type { Locale } from "@/content";

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}
