// Tests de fumée : cohérence du dépôt, identité, liens locaux.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(resolve(root, f), 'utf8');

test('l\'identité est correcte : Árvore (pas rvore)', () => {
  const index = read('index.html');
  assert.match(index, /Árvore/);
  assert.doesNotMatch(index, /Templo[\s-]rvore/i);
  assert.match(read('config.js'), /Templo Árvore da Vida/);
});

test('le nom et le sigle officiels sont présents (4ª Geração)', () => {
  const cfg = read('config.js');
  assert.match(cfg, /sigle: 'T\.A\.V\.'/);
  assert.match(cfg, /generation: '4ª Geração'/);
  assert.match(cfg, /fullName: 'Templo Árvore da Vida — 4ª Geração \(T\.A\.V\.\)'/);
  assert.match(read('index.html'), /T\.A\.V\. — 4ª Geração/);
  assert.match(read('i18n.js'), /T\.A\.V\. — 4ª Geração/);
});

test('le verset Apocalipse 22:14 et le logo officiel sont intégrés', () => {
  assert.match(read('config.js'), /verse: 'Apocalipse 22:14'/);
  assert.match(read('index.html'), /logo-templo-arvore-da-vida/);
  assert.match(read('index.html'), /cartaz-oficial/);
  for (const asset of ['assets/img/logo-templo-arvore-da-vida.png', 'assets/img/logo-templo-arvore-da-vida.webp',
    'assets/img/cartaz-oficial.jpg', 'assets/img/favicon-128.png']) {
    assert.ok(existsSync(resolve(root, asset)), `asset manquant: ${asset}`);
  }
});

test('les coordonnées officielles sont renseignées', () => {
  const cfg = read('config.js');
  assert.match(cfg, /temploarvordavida@gmail\.com/);
  assert.match(cfg, /931 089 204/);
  assert.match(cfg, /921 227 093/);
  assert.match(cfg, /948 226 809/);
  assert.match(cfg, /945 125 149/);
  // plus de placeholders
  assert.doesNotMatch(cfg, /999 999 999/);
  assert.doesNotMatch(cfg, /contacto@temploarvoredavida\.ao/);
  assert.doesNotMatch(read('index.html'), /999 999 999/);
});

test('le programme officiel des cultes est configuré', () => {
  const cfg = read('config.js');
  assert.match(cfg, /Noite da Intercessão/);
  assert.match(cfg, /Dia das Mamã Muilu/);
  assert.match(cfg, /Consulta Profética/);
  assert.match(cfg, /Culto de Combate Espiritual/);
  assert.match(cfg, /Culto de Louvor e Adoração/);
});

test('les moyens de dons sont vides (à renseigner manuellement plus tard)', () => {
  const cfg = read('config.js');
  assert.match(cfg, /methods: \[\]/);
});

test('l\'adresse indique Calemba 2 et la PEP', () => {
  const cfg = read('config.js');
  assert.match(cfg, /Calemba 2/);
  assert.match(cfg, /PEP/);
});

test('les 4 langues (PT, FR, KG, LN) sont proposées dans les pages', () => {
  for (const page of ['index.html', 'admin.html']) {
    const html = read(page);
    for (const lang of ['pt', 'fr', 'kg', 'ln']) {
      assert.match(html, new RegExp(`data-lang="${lang}"`), `${page}: bouton ${lang} manquant`);
    }
  }
});

test('la section Dons existe avec les méthodes configurables', () => {
  const html = read('index.html');
  assert.match(html, /id="donations"/);
  assert.match(html, /id="donations-list"/);
  const cfg = read('config.js');
  assert.match(cfg, /donations:/);
  assert.match(cfg, /methods:/);
});

test('tous les fichiers locaux référencés par les pages existent', () => {
  for (const page of ['index.html', 'admin.html']) {
    const html = read(page);
    const refs = [...html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
      assert.ok(existsSync(resolve(root, ref)), `${page}: fichier introuvable -> ${ref}`);
    }
  }
});

test('les pages chargent les scripts dans le bon ordre', () => {
  const html = read('index.html');
  const order = ['config.js', 'i18n.js', 'utils.js', 'data.js', 'supabase-client.js', 'site.js'];
  let last = -1;
  for (const script of order) {
    const pos = html.indexOf(script);
    assert.ok(pos > last, `script ${script} présent et ordonné`);
    last = pos;
  }
});

test('les pages définissent lang + meta description', () => {
  for (const page of ['index.html', 'admin.html']) {
    const html = read(page);
    assert.match(html, /<html lang="pt" data-lang="pt">/);
    assert.match(html, /name="description"/);
  }
});

test('aucun mot de passe en dur ne reste dans les pages', () => {
  for (const file of readdirSync(root).filter((f) => f.endsWith('.html') || f.endsWith('.js'))) {
    const content = read(file);
    assert.doesNotMatch(content, /ADMIN_PASSWORD|admin123/, `${file} ne doit pas contenir de mot de passe en dur`);
  }
});

test('le nom du leader est bien « Papa Simão Kimbangu Kiangani » (jamais « Pape »)', () => {
  for (const file of ['config.js', 'i18n.js', 'README.md', 'index.html', 'admin.html']) {
    const content = read(file);
    assert.doesNotMatch(content, /\bPape\s/, `${file} ne doit pas utiliser « Pape »`);
  }
  assert.match(read('config.js'), /Papa Simão Kimbangu Kiangani/);
});

test('le site démarre en portugais et propose un choix de langue explicite', () => {
  const html = read('index.html');
  assert.match(html, /id="lang-picker"/);
  assert.match(html, /data-pick="pt"/);
  assert.match(html, /data-pick="fr"/);
  assert.match(html, /data-pick="kg"/);
  assert.match(html, /data-pick="ln"/);
  assert.match(read('config.js'), /defaultLanguage: 'pt'/);
  assert.match(read('i18n.js'), /function resolveInitialLang/);
});

test('« Bolingo » n\'est jamais présenté comme un lieu : c\'est le slogan kimbanguiste', () => {
  for (const file of ['config.js', 'i18n.js', 'index.html', 'admin.html']) {
    assert.doesNotMatch(read(file), /Angola, Bolingo/i, `${file}`);
  }
  const i18n = read('i18n.js');
  assert.match(i18n, /Bolingo — Amor/);
  assert.match(i18n, /Mibéko — Mandamentos/);
  assert.match(i18n, /Misala — Obras/);
});
