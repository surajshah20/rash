import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://rashstudio.in';

const ROUTES = [
  {
    route: 'work',
    title: 'Work · RASH Studio',
    ogTitle: 'Work · RASH Studio',
    description:
      'Selected projects designed and built by RASH Studio — from own products to UX case studies.',
    image: `${BASE_URL}/og.jpg`,
    imageAlt: 'RASH Studio selected work',
  },
  {
    route: 'work/blushbook',
    title: 'Blushbook · RASH Studio',
    ogTitle: 'Blushbook — Photo Book Brand & Builder · RASH Studio',
    description:
      'A photo book business built from scratch: storefront, web builder, order system, and printed books delivered across Nepal.',
    image: `${BASE_URL}/og-blushbook.jpg`,
    imageAlt: 'Blushbook photo book builder',
  },
  {
    route: 'work/zentrade',
    title: 'ZenTrade · RASH Studio',
    ogTitle: 'ZenTrade — Trading App UX Case Study · RASH Studio',
    description:
      'Dark and light trading app concept for Indian markets, from research and wireframes to hi-fi screens.',
    image: `${BASE_URL}/og-zentrade.jpg`,
    imageAlt: 'ZenTrade trading app interface',
  },
  {
    route: 'work/manzil',
    title: 'Manzil · RASH Studio',
    ogTitle: 'Manzil · RASH Studio',
    description:
      'A stacking lunch carrier designed as a small building. A self-initiated concept by RASH Studio: product, identity, packaging, 3D imagery and website.',
    image: `${BASE_URL}/og-manzil.jpg`,
    imageAlt: 'A street of stacked enamel lunch carriers in different heights and colours against a pale blue wall',
  },
  {
    route: 'work/jal',
    title: 'Jal · RASH Studio',
    ogTitle: 'Jal · RASH Studio',
    description:
      'A lokta paper mill whose identity is a watermark. A self-initiated concept by RASH Studio: naming, lettering, 3D imagery and a hand-written WebGL website.',
    image: `${BASE_URL}/og-jal.jpg`,
    imageAlt: 'A glowing sheet of handmade paper with the word jal as a watermark',
  },
  {
    route: 'work/ukalo',
    title: 'Ukalo · RASH Studio',
    ogTitle: 'Ukalo · RASH Studio',
    description:
      'Treks in Nepal, chosen by altitude. A self-initiated concept by RASH Studio: naming, identity, trail signs and a website with a live map of the real terrain.',
    image: `${BASE_URL}/og-ukalo.jpg`,
    imageAlt: 'Trail signs with large height numerals on a striped post, between a contour map and a photograph of Everest',
  },
  {
    route: 'work/zumlo',
    title: 'Zumlo 2.0 — RASH Studio',
    ogTitle: 'Zumlo 2.0 — RASH Studio',
    description:
      'Mood, stress and daily activity in one calm wellness app. UI/UX by RASH Studio.',
    image: `${BASE_URL}/work/zumlo/cards/zumlo-card-2880x1370.jpg`,
    imageAlt: 'Zumlo 2.0 mood tracker and wellness app screens',
  },
  {
    route: 'services',
    title: 'Services · RASH Studio',
    ogTitle: 'Services · RASH Studio',
    description:
      'Design and development under one roof: brand identity, UI/UX, packaging, and full-stack websites and apps.',
    image: `${BASE_URL}/og.jpg`,
    imageAlt: 'RASH Studio services',
  },
  {
    route: 'about',
    title: 'About · RASH Studio',
    ogTitle: 'About · RASH Studio',
    description:
      'Two people. One designs, one builds. Meet Sagar Shah and Suraj Shah, the founders of RASH Studio.',
    image: `${BASE_URL}/og.jpg`,
    imageAlt: 'RASH Studio team',
  },
  {
    route: 'contact',
    title: 'Contact · RASH Studio',
    ogTitle: 'Contact · RASH Studio',
    description:
      'Send a brief or book a call with RASH Studio. Based in Kathmandu & Bengaluru, working worldwide.',
    image: `${BASE_URL}/og.jpg`,
    imageAlt: 'Contact RASH Studio',
  },
];

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

const templatePath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing ${templatePath}; run vite build first.`);
}
const template = fs.readFileSync(templatePath, 'utf8');

for (const item of ROUTES) {
  const url = `${BASE_URL}/${item.route}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(item.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeAttr(item.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeAttr(url)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeAttr(url)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeAttr(item.ogTitle)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeAttr(item.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeAttr(item.image)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
    `<meta property="og:image:alt" content="${escapeAttr(item.imageAlt)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeAttr(item.ogTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeAttr(item.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeAttr(item.image)}" />`
  );

  const outDir = path.join(DIST_DIR, item.route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`Generated dist/${item.route}/index.html`);
}
