/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` menghasilkan folder `out/` siap GitHub Pages.
  output: "export",
  trailingSlash: true,
  // Diisi otomatis oleh workflow GitHub Actions ("" untuk repo <user>.github.io).
  basePath: process.env.BASE_PATH || "",
  images: { unoptimized: true },
};

// Redirect "/" hanya untuk dev server; GitHub Pages memakai public/index.html.
if (process.env.NODE_ENV === "development") {
  nextConfig.redirects = async () => [
    { source: "/", destination: "/id", permanent: false },
  ];
}

export default nextConfig;
