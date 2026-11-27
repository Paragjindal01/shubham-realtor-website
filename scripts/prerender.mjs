import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const dist = 'dist';
const cache = 'node_modules/.cache';
const headMarker = /<!-- SEO:start -->[\s\S]*?<!-- SEO:end -->/;
const rootMarker = '<div id="root"></div>';
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function escapeMarkup(value) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function meta(attribute, name, value) {
  return `<meta ${attribute}="${name}" content="${escapeMarkup(value)}" />`;
}

function renderHead(page) {
  const tags = [
    `<title>${escapeMarkup(page.title)}</title>`,
    meta('name', 'description', page.description),
  ];
  if (page.canonical) {
    tags.push(
      `<link rel="canonical" href="${escapeMarkup(page.canonical)}" />`,
      meta('property', 'og:type', 'website'),
      meta('property', 'og:site_name', 'Shubham Saini'),
      meta('property', 'og:locale', 'en_CA'),
      meta('property', 'og:title', page.title),
      meta('property', 'og:description', page.description),
      meta('property', 'og:url', page.canonical),
      meta('property', 'og:image', page.image),
      meta('name', 'twitter:card', 'summary_large_image'),
    );
  }
  if (page.noindex) tags.push(meta('name', 'robots', 'noindex, follow'));
  if (page.structuredData) {
    const data = JSON.stringify(page.structuredData).replaceAll('<', '\\u003c');
    tags.push(`<script type="application/ld+json">${data}</script>`);
  }
  return tags.join('\n    ');
}

const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!headMarker.test(template) || !template.includes(rootMarker)) {
  throw new Error('The site HTML is missing its SEO or React mount markers.');
}

await mkdir(cache, { recursive: true });
const renderDir = await mkdtemp(join(cache, 'shubham-prerender-'));
try {
  await build({
    build: {
      ssr: 'src/entry-server.js',
      outDir: renderDir,
      copyPublicDir: false,
      reportCompressedSize: false,
    },
  });
  const { buildPaths, prerenderPage, SITE_ORIGIN, sitemapPaths } =
    await import(pathToFileURL(join(renderDir, 'entry-server.js')).href);

  for (const path of buildPaths) {
    const { page, content } = prerenderPage(path);
    const file = join(dist, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    const html = template
      .replace(headMarker, () => renderHead(page))
      .replace(rootMarker, () => `<div id="root" data-prerendered-path="${escapeMarkup(path)}">${content}</div>`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }

  const urls = sitemapPaths.map((path) => `  <url><loc>${escapeMarkup(SITE_ORIGIN + path)}</loc></url>`);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(join(dist, 'sitemap.xml'), sitemap);
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
  console.log(`Prerendered ${buildPaths.length} pages and generated a sitemap with ${sitemapPaths.length} URLs.`);
} finally {
  await rm(renderDir, { recursive: true, force: true });
}
