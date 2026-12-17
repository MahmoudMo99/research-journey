import { readFile, writeFile } from 'node:fs/promises';

const SITE_URL = 'https://mahmoud-research.vercel.app';

const journalFile = new URL('../public/data/research-journal.json', import.meta.url);

const sitemapFile = new URL('../public/sitemap.xml', import.meta.url);

const entries = JSON.parse(await readFile(journalFile, 'utf8'));

const paths = [
  '/',
  '/journey',
  '/journal',
  ...entries.map((entry) => `/journal/${encodeURIComponent(entry.slug)}`),
];

const urls = [...new Set(paths)].map((path) => new URL(path, SITE_URL).href);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`),
  '</urlset>',
].join('\n');

await writeFile(sitemapFile, `${sitemap}\n`, 'utf8');

console.log(`Sitemap generated successfully: ${urls.length} URLs.`);
