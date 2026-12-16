"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/content";

export function LanguageSwitcher({ current }: { current: string }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <span className="lang-switch" aria-label="Language">
      {locales.map((locale) =>
        locale === current ? (
          <span key={locale} className="current" aria-current="true">
            {locale.toUpperCase()}
          </span>
        ) : (
          <Link key={locale} href={`/${locale}${rest ? `/${rest}` : ""}`}>
            {locale.toUpperCase()}
          </Link>
        ),
      )}
    </span>
  );
}
