import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, isLocale, locales } from "@/content";
import { site } from "@/site.config";
import { LanguageSwitcher } from "../components/language-switcher";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.name,
      template: `%s · ${site.name}`,
    },
    description: getDictionary(lang).metaDescription,
    openGraph: {
      title: site.name,
      description: getDictionary(lang).metaDescription,
      url: `/${lang}`,
      siteName: site.name,
      locale: lang,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    return (
      <html lang="en">
        <body>
          <p>
            Page not found. <Link href="/en">Go home</Link>
          </p>
        </body>
      </html>
    );
  }

  const dict = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <header className="site-header">
          <Link href={`/${lang}`} className="handle">
            @{site.handle}
          </Link>
          <LanguageSwitcher current={lang} />
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          © {new Date().getFullYear()} {site.name} · {dict.footer}
        </footer>
      </body>
    </html>
  );
}
