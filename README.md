# Portfolio

Situs portofolio minimalis (ala leerob.com) dengan Next.js App Router, konten placeholder, dan dua bahasa: Inggris (`/en`) dan Indonesia (`/id`).

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000 (otomatis diarahkan ke `/id`).

## Build produksi

```bash
npm run build
npm start
```

## Mengganti isi

- `site.config.ts` - nama, handle, email, dan tautan sosial.
- `content/en.ts` dan `content/id.ts` - bio, catatan, dan tulisan untuk tiap bahasa.
- `app/globals.css` - warna, tipografi, dan tata letak.

## Struktur

```
app/
  [lang]/
    layout.tsx          # html/body, header, footer, metadata
    page.tsx            # halaman utama (bio, catatan, tulisan)
    notes/[slug]/       # halaman catatan
    blog/[slug]/        # halaman tulisan
  components/
    language-switcher.tsx
content/
  en.ts, id.ts, types.ts, index.ts
lib/
  format-date.ts
site.config.ts
```

Semua halaman di-generate statis saat build (`generateStaticParams`), jadi bisa di-host di Vercel, Netlify, GitHub Pages, atau server apa pun yang mendukung Node.

## Deploy ke GitHub Pages

1. Buat repository di GitHub, lalu hubungkan dan push:

   ```bash
   git remote add origin https://github.com/8888pai/<nama-repo>.git
   git push -u origin main
   ```

2. Di GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Setiap push ke `main`, workflow `.github/workflows/deploy.yml` otomatis build (static export ke `out/`) dan deploy.
4. Situs tersedia di `https://8888pai.github.io/<nama-repo>/`, atau `https://8888pai.github.io/` jika repo dinamai `8888pai.github.io`. `basePath` diatur otomatis oleh workflow sesuai nama repo, dan `public/index.html` mengarahkan pengunjung ke `/id/`.

`npm run build` sekarang menghasilkan situs statis di folder `out/` yang bisa di-preview dengan `npx serve out`.
