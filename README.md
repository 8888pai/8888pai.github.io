# portfolio

Situs portofolio minimalis (inspirasinya [leerob.com](https://leerob.com)) pakai Next.js App Router, static export, dan bilingual EN/ID.

## jalanin

```bash
npm install
npm run dev
```

Buka `localhost:3000`, otomatis redirect ke `/id`.

## ganti konten

- nama, email, sosmed: `site.config.ts`
- bio, catatan, tulisan: `content/en.ts` dan `content/id.ts`
- warna, font, layout: `app/globals.css`

Slug catatan/tulisan sengaja sama di kedua bahasa biar tombol ganti bahasa tetap di halaman yang sama.

## struktur

```
app/[lang]/            layout, home, notes/[slug], blog/[slug]
app/components/        language switcher
content/               dictionary en/id + tipe
lib/format-date.ts     format tanggal per bahasa
public/index.html      redirect ke /id (dipakai di GitHub Pages)
.github/workflows/     deploy otomatis
```

## deploy

Build-nya static export (`output: "export"`), hasilnya di folder `out/`:

```bash
npm run build
npx serve out
```

Production jalan di GitHub Pages. Push ke `main` → workflow `.github/workflows/deploy.yml` build dan deploy. `basePath` diatur otomatis: kosong untuk repo `<user>.github.io`, dan `/<nama-repo>` untuk repo biasa.

Catatan: `trailingSlash` aktif, jadi URL selalu pakai akhiran `/`.
