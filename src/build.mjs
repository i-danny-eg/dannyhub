import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { page } from './layout.mjs';
import { pages } from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

for (const p of pages) {
  const html = page({
    title: p.title,
    description: p.description,
    active: p.active,
    body: p.body,
    file: p.file,
  });
  await writeFile(join(root, p.file), html, 'utf8');
  console.log('built', p.file);
}

// sitemap
const { SITE } = await import('./layout.mjs');
const urls = pages
  .filter((p) => p.file !== '404.html')
  .map((p) => `  <url><loc>${SITE.base}${p.file === 'index.html' ? '' : p.file}</loc></url>`)
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
await writeFile(join(root, 'sitemap.xml'), sitemap, 'utf8');
console.log('built sitemap.xml');
