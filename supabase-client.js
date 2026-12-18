// supabase-client.js — client Supabase unique + couche d'accès aux données.
// Expose `window.supabaseClient` (client réel ou null si non configuré)
// et `window.DataService` : select / count / insert / update / remove,
// avec un magasin local (localStorage) en mode démonstration.

(function () {
  'use strict';

  var cfg = (window.APP_CONFIG || {}).supabase || {};
  var configured = !!(cfg.url && cfg.anonKey && window.supabase && window.supabase.createClient);

  var client = null;
  if (configured) {
    try {
      client = window.supabase.createClient(cfg.url, cfg.anonKey);
    } catch (e) {
      console.error('Supabase: initialisation impossible', e);
      configured = false;
    }
  }

  window.supabaseClient = client;
  window.SUPABASE_CONFIGURED = configured;

  /* ---------- Magasin local (mode démo) ---------- */
  var STORE_KEY = 'templo_demo_data';

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function seedStore() {
    var base = (typeof FALLBACK_DATA !== 'undefined') ? FALLBACK_DATA : {};
    var store = {};
    Object.keys(base).forEach(function (key) {
      store[key] = clone(base[key]);
    });
    return store;
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    var seeded = seedStore();
    saveStore(seeded);
    return seeded;
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (e) { /* stockage indisponible : on reste en mémoire */ }
  }

  function nextId(list) {
    var max = 0;
    list.forEach(function (item) {
      var n = parseInt(item.id, 10);
      if (!isNaN(n) && n > max) max = n;
    });
    return max + 1;
  }

  function sortRows(list, field, ascending) {
    return list.slice().sort(function (a, b) {
      var va = String(a[field] || '').toLowerCase();
      var vb = String(b[field] || '').toLowerCase();
      if (va < vb) return ascending === false ? 1 : -1;
      if (va > vb) return ascending === false ? -1 : 1;
      return 0;
    });
  }

  /* ---------- Lecture ---------- */
  async function select(collection, opts) {
    opts = opts || {};

    if (!client) {
      var store = loadStore();
      var rows = clone(store[collection] || []);
      if (opts.orderBy) rows = sortRows(rows, opts.orderBy, opts.ascending);
      return { data: rows, error: null, fallback: true };
    }

    var query = client.from(collection).select(opts.columns || '*');
    if (opts.orderBy) query = query.order(opts.orderBy, { ascending: opts.ascending !== false });

    var res = await query;
    if (res.error) return { data: [], error: res.error, fallback: false };
    return { data: res.data || [], error: null, fallback: false };
  }

  async function count(collection) {
    if (!client) {
      var store = loadStore();
      return { count: (store[collection] || []).length, error: null, fallback: true };
    }
    var res = await client.from(collection).select('*', { count: 'exact', head: true });
    if (res.error) return { count: 0, error: res.error, fallback: false };
    return { count: res.count || 0, error: null, fallback: false };
  }

  /* ---------- Écriture ---------- */
  async function insert(collection, payload) {
    if (!client) {
      var store = loadStore();
      var list = store[collection] || (store[collection] = []);
      var row = Object.assign({}, payload, { id: nextId(list), created_at: new Date().toISOString() });
      list.push(row);
      saveStore(store);
      return { data: row, error: null, fallback: true };
    }
    var res = await client.from(collection).insert(payload).select().single();
    if (res.error) return { data: null, error: res.error, fallback: false };
    return { data: res.data, error: null, fallback: false };
  }

  async function update(collection, id, payload) {
    if (!client) {
      var store = loadStore();
      var list = store[collection] || [];
      var idx = list.findIndex(function (row) { return String(row.id) === String(id); });
      if (idx === -1) return { data: null, error: new Error('not-found'), fallback: true };
      list[idx] = Object.assign({}, list[idx], payload);
      saveStore(store);
      return { data: list[idx], error: null, fallback: true };
    }
    var res = await client.from(collection).update(payload).eq('id', id).select().single();
    if (res.error) return { data: null, error: res.error, fallback: false };
    return { data: res.data, error: null, fallback: false };
  }

  async function remove(collection, id) {
    if (!client) {
      var store = loadStore();
      var list = store[collection] || [];
      store[collection] = list.filter(function (row) { return String(row.id) !== String(id); });
      saveStore(store);
      return { error: null, fallback: true };
    }
    var res = await client.from(collection).delete().eq('id', id);
    if (res.error) return { error: res.error, fallback: false };
    return { error: null, fallback: false };
  }

  window.DataService = {
    isConfigured: function () { return configured; },
    client: client,
    select: select,
    count: count,
    insert: insert,
    update: update,
    remove: remove,
    resetDemoData: function () {
      var seeded = seedStore();
      saveStore(seeded);
      return seeded;
    }
  };
})();
