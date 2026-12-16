export type Locale = "en" | "id";

export type Note = {
  slug: string;
  title: string;
  paragraphs: string[];
};

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2026-08-14"
  summary: string;
  paragraphs: string[];
};

export type Dictionary = {
  metaDescription: string;
  bio: string[];
  notesHeading: string;
  blogHeading: string;
  notes: Note[];
  posts: Post[];
  footer: string;
  back: string;
};
