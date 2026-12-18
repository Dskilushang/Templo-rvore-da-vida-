// Tests de la couche d'accès aux données en mode démo (sans Supabase).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function createCtx() {
  const mem = {};
  const ctx = {
    console,
    localStorage: {
      getItem: (k) => (k in mem ? mem[k] : null),
      setItem: (k, v) => { mem[k] = String(v); },
      removeItem: (k) => { delete mem[k]; }
    },
    sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    navigator: {}
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['config.js', 'i18n.js', 'utils.js', 'data.js', 'supabase-client.js']) {
    vm.runInContext(readFileSync(resolve(root, f), 'utf8'), ctx, { filename: f });
  }
  return ctx;
}

test('DataService bascule en mode démo quand Supabase est absent', async () => {
  const ctx = createCtx();
  const configured = vm.runInContext('DataService.isConfigured()', ctx);
  assert.equal(configured, false);
  const res = await vm.runInContext("DataService.select('activites')", ctx);
  assert.equal(res.fallback, true);
  assert.equal(res.data.length, 4);
});

test('CRUD en mode démo : insert, update, remove', async () => {
  const ctx = createCtx();
  const before = (await vm.runInContext("DataService.select('membres')", ctx)).data.length;

  const created = await vm.runInContext("DataService.insert('membres', { nom: 'Test', departement: 'Chorale' })", ctx);
  assert.equal(created.error, null);
  assert.ok(created.data.id);

  const afterInsert = (await vm.runInContext("DataService.select('membres')", ctx)).data.length;
  assert.equal(afterInsert, before + 1);

  const updated = await vm.runInContext(`DataService.update('membres', ${created.data.id}, { nom: 'Test 2' })`, ctx);
  assert.equal(updated.data.nom, 'Test 2');

  const removed = await vm.runInContext(`DataService.remove('membres', ${created.data.id})`, ctx);
  assert.equal(removed.error, null);
  const afterRemove = (await vm.runInContext("DataService.select('membres')", ctx)).data.length;
  assert.equal(afterRemove, before);
});

test('les compteurs reflètent le magasin démo', async () => {
  const ctx = createCtx();
  const c = await vm.runInContext("DataService.count('departements')", ctx);
  assert.equal(c.count, 7);
  const act = await vm.runInContext("DataService.count('activites')", ctx);
  assert.equal(act.count, 4);
});

test('tri par ordre alphabétique', async () => {
  const ctx = createCtx();
  const res = await vm.runInContext("DataService.select('departements', { orderBy: 'nom' })", ctx);
  const names = res.data.map((d) => d.nom);
  const expected = names.slice().sort((a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : 1));
  assert.deepEqual([...names], [...expected]);
});
