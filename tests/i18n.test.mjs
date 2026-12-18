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
const exports_ = vm.runInContext('({ translations, t, setLanguage, Utils })', ctx);
const { translations, t, setLanguage, Utils } = exports_;

test('les clés existent dans les deux langues', () => {
  const keys = ['nav.home', 'about.title', 'contact.send', 'admin.login', 'activities.empty'];
  for (const key of keys) {
    assert.ok(translations.pt, 'pt présent');
    assert.ok(translations.fr, 'fr présent');
    assert.notEqual(t(key), key, `clé résolue: ${key}`);
  }
});

test('basculer la langue change la traduction', () => {
  setLanguage('fr', { silent: true });
  assert.equal(t('nav.home'), 'Accueil');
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

test('dayLabel traduit les jours dans les deux langues', () => {
  assert.equal(Utils.dayLabel('SUN', 'pt'), 'Domingo');
  assert.equal(Utils.dayLabel('DIM', 'fr'), 'Dimanche');
  assert.equal(Utils.dayLabel('WED', 'pt'), 'Quarta');
  assert.equal(Utils.dayLabel('???', 'pt'), '???');
});
