// supabase-client.js — création unique du client Supabase.
// Expose `window.supabaseClient` (client réel ou null si non configuré)
// et `window.DataService` : couche d'accès aux données avec repli local.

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

  function fallback(collection) {
    var src = (typeof FALLBACK_DATA !== 'undefined' && FALLBACK_DATA[collection]) || [];
    // copie superficielle pour éviter les mutations
    return src.map(function (item) { return Object.assign({}, item); });
  }

  function order(list, field, ascending) {
    return list.slice().sort(function (a, b) {
      var va = String(a[field] || '').toLowerCase();
      var vb = String(b[field] || '').toLowerCase();
      if (va < vb) return ascending === false ? 1 : -1;
      if (va > vb) return ascending === false ? -1 : 1;
      return 0;
    });
  }

  async function select(collection, opts) {
    opts = opts || {};

    if (!client) {
      var rows = fallback(collection);
      if (opts.orderBy) rows = order(rows, opts.orderBy, opts.ascending);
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
      return { count: fallback(collection).length, error: null, fallback: true };
    }
    var res = await client.from(collection).select('*', { count: 'exact', head: true });
    if (res.error) return { count: 0, error: res.error, fallback: false };
    return { count: res.count || 0, error: null, fallback: false };
  }

  window.DataService = {
    isConfigured: function () { return configured; },
    client: client,
    select: select,
    count: count
  };
})();
