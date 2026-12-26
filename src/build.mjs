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
  });
  await writeFile(join(root, p.file), html, 'utf8');
  console.log('built', p.file);
}
