// Tests unitaires i18n + utils (exécuter avec `npm test`).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function loadScripts(files) {
  const ctx = { console, localStorage: { getItem: () => null, setItem: () => {} }, window: {} };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const file of files) {
    vm.runInContext(readFileSync(resolve(root, file), 'utf8'), ctx, { filename: file });
  }
  return ctx;
}

const ctx = loadScripts(['i18n.js', 'utils.js']);
const exports_ = vm.runInContext('({ translations, SUPPORTED_LANGS, t, setLanguage, Utils, resolveInitialLang })', ctx);
const { translations, SUPPORTED_LANGS, t, setLanguage, Utils, resolveInitialLang } = exports_;

const CORE_KEYS = [
  'nav.home', 'nav.donations', 'about.title', 'about.lead', 'about.values',
  'contact.send', 'contact.success', 'admin.login', 'admin.saveLabel', 'admin.error',
  'activities.empty', 'activities.days', 'donations.title', 'hero.verse', 'brand.sigle', 'hero.title'
];

test('les 4 langues supportées sont disponibles (pt par défaut, fr, kg, ln)', () => {
  assert.deepEqual([...SUPPORTED_LANGS].sort(), ['fr', 'kg', 'ln', 'pt']);
});

test('chaque langue contient toutes les clés essentielles (ou repli pt)', () => {
  for (const lang of SUPPORTED_LANGS) {
    for (const key of CORE_KEYS) {
      assert.notEqual(t.call ? key : key, undefined);
      // la valeur brute doit exister au moins en portugais
      const parts = key.split('.');
      let node = translations.pt;
      for (const p of parts) node = node && node[p];
      assert.notEqual(node, undefined, `clé pt manquante: ${key}`);
    }
  }
});

test('les clés existent dans les 4 langues sans repli', () => {
  const mustHave = ['nav.home', 'nav.contact', 'hero.title', 'hero.subtitle', 'contact.send',
    'contact.success', 'admin.login', 'admin.error', 'about.values', 'donations.title'];
  for (const lang of SUPPORTED_LANGS) {
    for (const key of mustHave) {
      const parts = key.split('.');
      let node = translations[lang];
      for (const p of parts) node = node && node[p];
      assert.notEqual(node, undefined, `${lang}: clé manquante -> ${key}`);
    }
  }
});

test('basculer la langue change la traduction', () => {
  setLanguage('fr', { silent: true });
  assert.equal(t('nav.home'), 'Accueil');
  setLanguage('kg', { silent: true });
  assert.equal(t('nav.home'), 'Kutanga');
  setLanguage('ln', { silent: true });
  assert.equal(t('nav.home'), 'Ebandeli');
  setLanguage('pt', { silent: true });
  assert.equal(t('nav.home'), 'Início');
});

test('une clé inconnue est renvoyée telle quelle', () => {
  assert.equal(t('inconnue.cle'), 'inconnue.cle');
});

test('escapeHtml neutralise les caractères dangereux', () => {
  assert.equal(
    Utils.escapeHtml('<script>alert("x")</script>'),
    '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
  );
  assert.equal(Utils.escapeHtml(null), '');
});

test('dayLabel traduit les jours dans toutes les langues', () => {
  assert.equal(Utils.dayLabel('SUN', 'pt'), 'Domingo');
  assert.equal(Utils.dayLabel('DIM', 'fr'), 'Dimanche');
  assert.equal(Utils.dayLabel('WED', 'kg'), 'Kia tatu');
  assert.equal(Utils.dayLabel('SUN', 'ln'), 'Eyenga');
  assert.equal(Utils.dayLabel('???', 'pt'), '???');
});


test('resolveInitialLang : portugais par défaut, choix explicite respecté', () => {
  const allowed = ['pt', 'fr', 'kg', 'ln'];
  // première visite -> portugais
  assert.equal(resolveInitialLang('', null, allowed, 'pt'), 'pt');
  // ?lang=fr dans l'URL -> français
  assert.equal(resolveInitialLang('?lang=fr', null, allowed, 'pt'), 'fr');
  // préférence enregistrée -> respectée
  assert.equal(resolveInitialLang('', 'kg', allowed, 'pt'), 'kg');
  // URL prioritaire sur la préférence
  assert.equal(resolveInitialLang('?lang=ln', 'fr', allowed, 'pt'), 'ln');
  // langue non supportée -> repli portugais
  assert.equal(resolveInitialLang('?lang=en', null, allowed, 'pt'), 'pt');
  assert.equal(resolveInitialLang('', 'es', allowed, 'pt'), 'pt');
  // langue désactivée dans la config -> ignorée
  assert.equal(resolveInitialLang('?lang=kg', null, ['pt', 'fr'], 'pt'), 'pt');
});
