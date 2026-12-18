// Vérifie que tous les fichiers locaux référencés par les pages existent.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', 'admin.html'];
let failed = false;

for (const page of pages) {
  const html = readFileSync(resolve(root, page), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
    if (!existsSync(resolve(root, ref))) {
      console.error(`✗ ${page}: fichier introuvable -> ${ref}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log('✓ Tous les liens locaux sont valides.');
