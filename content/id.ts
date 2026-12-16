import type { Dictionary } from "./types";

export const id: Dictionary = {
  metaDescription:
    "Software engineer dan penulis. Portofolio minimalis dengan catatan dan tulisan.",
  bio: [
    "Saya M Rizal Rifa'i. Saya membangun produk web, menulis tentang teknologi, dan kadang mengajar.",
    "Ini teks placeholder. Ubah content/id.ts untuk menjadikannya milikmu.",
  ],
  notesHeading: "Catatan",
  blogHeading: "Tulisan",
  notes: [
    {
      slug: "beliefs",
      title: "Hal-hal yang saya yakini",
      paragraphs: [
        "Sederhana mengalahkan pintar. Software terbaik adalah software yang bisa dipahami orang.",
        "Ini catatan placeholder. Ganti di content/id.ts.",
      ],
    },
    {
      slug: "developer-experience",
      title: "Pengalaman developer",
      paragraphs: [
        "Pengalaman developer yang baik adalah soal menghilangkan friksi: umpan balik cepat, error yang jelas, dan default yang sulit salah.",
        "Ini catatan placeholder. Ganti di content/id.ts.",
      ],
    },
    {
      slug: "personal-software",
      title: "Software personal",
      paragraphs: [
        "Software paling menarik sering kali dibuat untuk satu orang saja.",
        "Ini catatan placeholder. Ganti di content/id.ts.",
      ],
    },
  ],
  posts: [
    {
      slug: "hello-world",
      title: "Halo, dunia",
      date: "2026-11-02",
      summary: "Kenapa akhirnya saya mulai menuliskan sesuatu.",
      paragraphs: [
        "Ini tulisan pertama saya. Isinya placeholder supaya kamu bisa melihat cara kerja blog-nya.",
        "Setiap tulisan ada di content/en.ts dan content/id.ts. Tambahkan entri baru ke array posts dan halamannya dibuat otomatis.",
      ],
    },
    {
      slug: "why-minimal-websites",
      title: "Kenapa situs saya sengaja membosankan",
      date: "2026-08-14",
      summary: "Tanpa animasi, tanpa popup, hanya teks.",
      paragraphs: [
        "Situs pribadi tidak perlu seperti peluncuran produk. Teks, tautan, dan font yang nyaman dibaca sudah cukup.",
        "Ini tulisan placeholder. Ganti di content/id.ts.",
      ],
    },
    {
      slug: "learning-in-public",
      title: "Belajar di depan publik",
      date: "2026-03-01",
      summary: "Menulis sebagai cara berpikir jernih.",
      paragraphs: [
        "Menulis memaksa kamu menyadari apa yang sebenarnya belum kamu pahami.",
        "Ini tulisan placeholder. Ganti di content/id.ts.",
      ],
    },
  ],
  footer: "Dibuat dengan Next.js",
  back: "← Kembali",
};
