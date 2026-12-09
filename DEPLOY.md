# Cloudflare Pages Deployment Guide — RASH (`rash.studio`)

## Build Settings
- **Build command**: `npm run build` (`tsc -b && vite build`)
- **Build output directory**: `dist`
- **Node version**: `24.12.0` (set `NODE_VERSION=24.12.0` in Cloudflare Pages environment variables)
- **SPA Routing**: No `public/404.html` is included so Cloudflare Pages automatically falls back to `index.html` for direct visits to `/work`, `/services`, `/about`, `/contact`, and `/work/:slug`. React Router handles unknown routes in `src/App.tsx`.

## Before Launch on `rash.studio`
- [ ] Remove `<meta name="robots" content="noindex, nofollow" />` (and its `<!-- DEMO: ... -->` comment) from `index.html`.
- [ ] Remove `Disallow: /` in `public/robots.txt` (or replace with `Allow: /` and `Sitemap: https://rash.studio/sitemap.xml`).
- [ ] Add custom domain `rash.studio` in Cloudflare Pages.
- [ ] Verify `public/sitemap.xml` is accessible at `https://rash.studio/sitemap.xml` and submit in Google Search Console.
