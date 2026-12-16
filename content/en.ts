import type { Dictionary } from "./types";

export const en: Dictionary = {
  metaDescription:
    "Software engineer and writer. A minimal portfolio with notes and essays.",
  bio: [
    "I'm M Rizal Rifa'i. I build things for the web, write about technology, and occasionally teach.",
    "This is placeholder text. Edit content/en.ts to make it yours.",
  ],
  notesHeading: "Notes",
  blogHeading: "Writing",
  notes: [
    {
      slug: "beliefs",
      title: "Things I believe",
      paragraphs: [
        "Simple beats clever. The best software is the software people can understand.",
        "This is a placeholder note. Replace it in content/en.ts.",
      ],
    },
    {
      slug: "developer-experience",
      title: "Developer experience",
      paragraphs: [
        "Good developer experience is about removing friction: fast feedback, clear errors, and defaults that are hard to get wrong.",
        "This is a placeholder note. Replace it in content/en.ts.",
      ],
    },
    {
      slug: "personal-software",
      title: "Personal software",
      paragraphs: [
        "The most interesting software is often built for an audience of one.",
        "This is a placeholder note. Replace it in content/en.ts.",
      ],
    },
  ],
  posts: [
    {
      slug: "hello-world",
      title: "Hello, world",
      date: "2026-11-02",
      summary: "Why I finally started writing things down.",
      paragraphs: [
        "This is my first post. It is a placeholder so you can see how the blog works.",
        "Each post lives in content/en.ts and content/id.ts. Add a new entry to the posts array and the page is generated automatically.",
      ],
    },
    {
      slug: "why-minimal-websites",
      title: "Why I keep my website boring",
      date: "2026-08-14",
      summary: "No animations, no popups, just text.",
      paragraphs: [
        "A personal site does not need to be a product launch. Text, links, and a readable font are enough.",
        "This is a placeholder post. Replace it in content/en.ts.",
      ],
    },
    {
      slug: "learning-in-public",
      title: "Learning in public",
      date: "2026-03-01",
      summary: "Writing as a way to think clearly.",
      paragraphs: [
        "Writing forces you to notice what you do not actually understand.",
        "This is a placeholder post. Replace it in content/en.ts.",
      ],
    },
  ],
  footer: "Built with Next.js",
  back: "← Back",
};
