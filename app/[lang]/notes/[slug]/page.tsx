import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getDictionary(lang).notes.map((note) => ({ lang, slug: note.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};

  const note = getDictionary(lang).notes.find((item) => item.slug === slug);
  return note ? { title: note.title } : {};
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const note = dict.notes.find((item) => item.slug === slug);
  if (!note) notFound();

  return (
    <article className="prose">
      <Link href={`/${lang}`} className="back">
        {dict.back}
      </Link>
      <h1>{note.title}</h1>
      {note.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </article>
  );
}
