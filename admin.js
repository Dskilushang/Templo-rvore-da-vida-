// admin.js — espace d'administration du Templo Árvore da Vida.
// Authentification : Supabase Auth (email + mot de passe) quand Supabase est
// configuré. Sinon, mode démonstration local (sessionStorage + localStorage)
// pour visualiser et tester l'admin avec les données de repli de data.js.

(function () {
  'use strict';

  var cfg = window.APP_CONFIG || {};
  var esc = Utils.escapeHtml;
  var DEMO_SESSION_KEY = 'templo_demo_session';
  var DEMO_EMAIL = 'admin@temploarvoredavida.ao';
  var DEMO_PASSWORD = 'demo1234';

  var state = {
    user: null,
    page: 'dashboard',
    editing: null // { collection, id } | null
  };

  /* ---------- Vues ---------- */
  var VIEW_IDS = ['#view-loading', '#view-login', '#view-app'];
  function showView(name) {
    var map = { loading: '#view-loading', login: '#view-login', app: '#view-app' };
    VIEW_IDS.forEach(function (sel) {
      var el = Utils.$(sel);
      if (el) el.hidden = sel !== map[name];
    });
  }

  /* ---------- Langue ---------- */
  function initialLang() {
    var allowed = (cfg.church && cfg.church.languages) || null;
    var search = (typeof window !== 'undefined' && window.location) ? window.location.search : '';
    return resolveInitialLang(search, getSavedLang(), allowed, cfg.defaultLanguage || 'pt');
  }

  function applyTranslations() {
    currentLang = currentLang || initialLang();
    document.documentElement.lang = currentLang;

    Utils.$$('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    Utils.$$('.lang-btn').forEach(function (btn) {
      var active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var titleEl = Utils.$('#page-title');
    if (titleEl && state.user) titleEl.textContent = pageTitle(state.page);
  }

  function pageTitle(page) {
    var keys = {
      dashboard: 'admin.dashboardTitle',
      activites: 'nav.activities',
      membres: 'admin.membersTitle',
      rapports: 'admin.reportsTitle',
      annonces: 'admin.announcementsTitle'
    };
    return t(keys[page] || 'admin.dashboardTitle');
  }

  /* ---------- Authentification ---------- */
  async function getSession() {
    if (DataService.isConfigured()) {
      try {
        var res = await window.supabaseClient.auth.getSession();
        if (res && res.data && res.data.session && res.data.session.user) {
          return { user: res.data.session.user, demo: false };
        }
      } catch (e) { /* ignore */ }
      return null;
    }
    try {
      var raw = sessionStorage.getItem(DEMO_SESSION_KEY);
      if (raw) return { user: JSON.parse(raw), demo: true };
    } catch (e) { /* ignore */ }
    return null;
  }

  async function signIn(email, password) {
    if (DataService.isConfigured()) {
      var res = await window.supabaseClient.auth.signInWithPassword({ email: email, password: password });
      if (res.error) throw res.error;
      return { user: res.data.user, demo: false };
    }
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      var user = { email: DEMO_EMAIL, id: 'demo' };
      try { sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user)); } catch (e) { /* ignore */ }
      return { user: user, demo: true };
    }
    throw new Error('invalid-credentials');
  }

  async function signOut() {
    if (DataService.isConfigured()) {
      try { await window.supabaseClient.auth.signOut(); } catch (e) { /* ignore */ }
    }
    try { sessionStorage.removeItem(DEMO_SESSION_KEY); } catch (e) { /* ignore */ }
    state.user = null;
    state.editing = null;
    showView('login');
  }

  function updateDemoHint() {
    ['#demo-hint', '#demo-banner'].forEach(function (sel) {
      var el = Utils.$(sel);
      if (el) el.hidden = DataService.isConfigured();
    });
    if (!DataService.isConfigured()) {
      var emailInput = Utils.$('#login-email');
      var passInput = Utils.$('#login-password');
      if (emailInput && !emailInput.value) emailInput.value = DEMO_EMAIL;
      if (passInput && !passInput.value) passInput.value = DEMO_PASSWORD;
    }
  }

  /* ---------- Définitions des collections (CRUD) ---------- */
  var JOUR_OPTIONS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  var COLLECTIONS = {
    activites: {
      titleKey: 'nav.activities',
      orderBy: 'jour',
      fields: [
        { name: 'jour', label: { pt: 'Dia', fr: 'Jour', kg: 'Lumbu', ln: 'Mokolo' }, type: 'select', options: JOUR_OPTIONS, required: true },
        { name: 'heure', label: { pt: 'Hora', fr: 'Heure', kg: 'Ngonga', ln: 'Ngonga' }, required: true },
        { name: 'titre', label: { pt: 'Título', fr: 'Titre', kg: 'Ntu ya kisalu', ln: 'Ntu ya mosala' }, required: true }
      ],
      columns: ['jour', 'heure', 'titre']
    },
    membres: {
      titleKey: 'admin.membersTitle',
      fields: [
        { name: 'nom', label: { pt: 'Nome', fr: 'Nom', kg: 'Nkumbu', ln: 'Nkombo' }, required: true },
        { name: 'departement', label: { pt: 'Departamento', fr: 'Département', kg: 'Kibundu', ln: 'Mosala' } }
      ],
      columns: ['nom', 'departement']
    },
    rapports: {
      titleKey: 'admin.reportsTitle',
      fields: [
        { name: 'nom', label: { pt: 'Nome do relatório', fr: 'Nom du rapport', kg: 'Nkumbu ya mukanda', ln: 'Nkombo ya mukanda' }, required: true },
        { name: 'departement', label: { pt: 'Departamento', fr: 'Département', kg: 'Kibundu', ln: 'Mosala' } }
      ],
      columns: ['nom', 'departement']
    },
    annonces: {
      titleKey: 'admin.announcementsTitle',
      allowNew: true,
      fields: [
        { name: 'titre', label: { pt: 'Título', fr: 'Titre', kg: 'Ntu ya nsangu', ln: 'Ntu ya nsango' }, required: true },
        { name: 'contenu', label: { pt: 'Conteúdo', fr: 'Contenu', kg: 'Nsangu', ln: 'Nsango' }, type: 'textarea' }
      ],
      columns: ['titre']
    }
  };

  /* ---------- Rendu ---------- */
  async function renderPage(page) {
    var content = Utils.$('#content-area');
    var titleEl = Utils.$('#page-title');
    if (!content) return;

    state.page = page;

    Utils.$$('.admin-nav-item').forEach(function (btn) {
      var active = btn.dataset.page === page;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    if (titleEl) titleEl.textContent = pageTitle(page);
    content.innerHTML = '<p class="empty">' + esc(t('admin.loading')) + '</p>';

    var html;
    try {
      if (page === 'dashboard') html = await renderDashboard();
      else if (COLLECTIONS[page]) html = await renderCollection(page);
      else html = '<p class="empty">' + esc(t('admin.empty')) + '</p>';
    } catch (error) {
      console.error(error);
      html = '<div class="alert alert-error" role="alert">' + esc(t('admin.error')) + '</div>';
    }
    content.innerHTML = html;
    bindCollectionEvents(page);
  }

  async function renderDashboard() {
    var results = await Promise.all([
      DataService.count('membres'),
      DataService.count('activites'),
      DataService.count('rapports'),
      DataService.count('annonces'),
      DataService.select('activites'),
      DataService.select('rapports')
    ]);

    var counts = [results[0].count, results[1].count, results[2].count, results[3].count];
    var hadError = results.some(function (r) { return r.error; });
    var activites = results[4].data || [];
    var rapports = results[5].data || [];

    var statsHtml = [
      t('admin.stats.members'),
      t('admin.stats.activities'),
      t('admin.stats.reports'),
      t('admin.stats.announcements')
    ].map(function (label, index) {
      return '<div class="stat-card">' +
        '<span class="stat-value">' + esc(counts[index]) + '</span>' +
        '<span class="stat-label">' + esc(label) + '</span>' +
        '</div>';
    }).join('');

    var activitiesHtml = activites.length
      ? activites.map(function (a) {
          return '<li class="row">' +
            '<span class="row-main"><strong>' + esc(Utils.dayLabel(a.jour)) + '</strong> · ' + esc(Utils.safe(a.heure)) + '</span>' +
            '<span class="row-side">' + esc(Utils.safe(a.titre)) + '</span>' +
            '</li>';
        }).join('')
      : '<li class="empty">' + esc(t('admin.empty')) + '</li>';

    var reportsHtml = rapports.length
      ? rapports.map(function (r) {
          return '<li class="row"><span class="row-main">' + esc(Utils.safe(r.nom)) + '</span></li>';
        }).join('')
      : '<li class="empty">' + esc(t('admin.empty')) + '</li>';

    return '' +
      (hadError ? '<div class="alert alert-error" role="alert">' + esc(t('admin.error')) + '</div>' : '') +
      '<section class="stats-grid">' + statsHtml + '</section>' +
      '<section class="panel">' +
        '<h2 class="panel-title">' + esc(t('admin.nextActivities')) + '</h2>' +
        '<ul class="rows">' + activitiesHtml + '</ul>' +
      '</section>' +
      '<section class="panel">' +
        '<h2 class="panel-title">' + esc(t('admin.recentReports')) + '</h2>' +
        '<ul class="rows">' + reportsHtml + '</ul>' +
      '</section>';
  }

  function fieldLabel(field) {
    return field.label[currentLang] || field.label.pt || field.name;
  }

  function renderForm(collection, item) {
    var def = COLLECTIONS[collection];
    item = item || {};
    var fieldsHtml = def.fields.map(function (field) {
      var id = 'f-' + field.name;
      var value = Utils.safe(item[field.name]);
      var input;
      if (field.type === 'textarea') {
        input = '<textarea id="' + id + '" name="' + field.name + '" rows="3">' + esc(value) + '</textarea>';
      } else if (field.type === 'select') {
        input = '<select id="' + id + '" name="' + field.name + '"' + (field.required ? ' required' : '') + '>' +
          field.options.map(function (opt) {
            var selected = opt === (item[field.name] || field.options[0]) ? ' selected' : '';
            return '<option value="' + esc(opt) + '"' + selected + '>' + esc(Utils.dayLabel(opt)) + '</option>';
          }).join('') + '</select>';
      } else {
        input = '<input id="' + id + '" name="' + field.name + '" type="text" value="' + esc(value) + '"' +
          (field.required ? ' required' : '') + '>';
      }
      return '<div class="field">' +
        '<label for="' + id + '">' + esc(fieldLabel(field)) + (field.required ? ' *' : '') + '</label>' +
        input + '</div>';
    }).join('');

    return '<form class="crud-form card" id="crud-form" data-collection="' + esc(collection) + '">' +
      fieldsHtml +
      '<div class="crud-actions">' +
        '<button type="submit" class="btn btn-primary btn-sm">' + esc(t('admin.saveLabel')) + '</button>' +
        '<button type="button" class="btn btn-ghost-dark btn-sm" id="crud-cancel">' + esc(t('admin.cancelLabel')) + '</button>' +
      '</div>' +
      '<p class="form-message" id="crud-message" hidden></p>' +
      '</form>';
  }

  async function renderCollection(collection) {
    var def = COLLECTIONS[collection];
    var opts = { orderBy: def.orderBy || 'nom' };
    if (collection === 'annonces') { opts = { orderBy: 'created_at', ascending: false }; }
    var res = await DataService.select(collection, opts);
    if (res.error) throw res.error;
    var rows = res.data || [];
    if (collection === 'activites') {
      var dayOrder = JOUR_OPTIONS;
      rows = rows.slice().sort(function (a, b) {
        return dayOrder.indexOf(String(a.jour).toUpperCase()) - dayOrder.indexOf(String(b.jour).toUpperCase());
      });
    }

    var editingItem = null;
    if (state.editing && state.editing.collection === collection && state.editing.id !== 'new') {
      editingItem = rows.find(function (r) { return String(r.id) === String(state.editing.id); }) || null;
    }
    var showForm = !!(state.editing && state.editing.collection === collection);
    var isNew = showForm && state.editing.id === 'new';

    var rowsHtml = rows.length
      ? rows.map(function (item) {
          var cells = def.fields.map(function (field) {
            var raw = Utils.safe(item[field.name]);
            var display = field.name === 'jour' ? Utils.dayLabel(raw) : raw;
            return '<span class="cell-' + field.name + '">' + esc(display) + '</span>';
          }).join(' ');
          return '<li class="row crud-row">' +
            '<span class="row-main">' + cells + '</span>' +
            '<span class="row-actions">' +
              '<button type="button" class="btn-mini" data-action="edit" data-id="' + esc(item.id) + '">' +
                esc(t('admin.editLabel')) + '</button>' +
              '<button type="button" class="btn-mini btn-mini-danger" data-action="delete" data-id="' + esc(item.id) + '">' +
                esc(t('admin.deleteLabel')) + '</button>' +
            '</span>' +
            '</li>';
        }).join('')
      : '<li class="empty">' + esc(t('admin.empty')) + '</li>';

    return '' +
      (res.fallback ? '<p class="demo-banner">' + esc(t('admin.demoMode')) + '</p>' : '') +
      '<div class="panel-head">' +
        '<button type="button" class="btn btn-primary btn-sm" id="crud-new">+ ' + esc(t('admin.newLabel')) + '</button>' +
      '</div>' +
      (showForm ? renderForm(collection, isNew ? {} : editingItem || {}) : '') +
      '<section class="panel ' + (showForm ? 'panel-dim' : '') + '">' +
        '<ul class="rows" id="crud-rows" data-collection="' + esc(collection) + '">' + rowsHtml + '</ul>' +
      '</section>';
  }

  /* ---------- Événements CRUD ---------- */
  function bindCollectionEvents(collection) {
    if (!COLLECTIONS[collection]) return;

    var newBtn = Utils.$('#crud-new');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        state.editing = { collection: collection, id: 'new' };
        renderPage(collection);
      });
    }

    var cancelBtn = Utils.$('#crud-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        state.editing = null;
        renderPage(collection);
      });
    }

    var form = Utils.$('#crud-form');
    if (form) {
      form.addEventListener('submit', async function (event) {
        event.preventDefault();
        var messageEl = Utils.$('#crud-message');
        var payload = {};
        var def = COLLECTIONS[collection];
        def.fields.forEach(function (field) {
          var input = form.querySelector('[name="' + field.name + '"]');
          if (input) payload[field.name] = input.value.trim();
        });
        var id = state.editing && state.editing.id;
        var result;
        try {
          if (id === 'new') result = await DataService.insert(collection, payload);
          else result = await DataService.update(collection, id, payload);
          if (result.error) throw result.error;
          state.editing = null;
          await renderPage(collection);
          var notif = Utils.$('#page-title');
          if (notif) { /* feedback discret via message global */ }
        } catch (error) {
          console.error(error);
          Utils.showMessage(messageEl, t('admin.error'), 'error');
        }
      });
    }

    var rowsEl = Utils.$('#crud-rows');
    if (rowsEl) {
      rowsEl.addEventListener('click', async function (event) {
        var btn = event.target.closest('button[data-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-action');
        var id = btn.getAttribute('data-id');

        if (action === 'edit') {
          state.editing = { collection: collection, id: id };
          renderPage(collection);
        } else if (action === 'delete') {
          if (!window.confirm(t('admin.confirmDelete'))) return;
          try {
            var res = await DataService.remove(collection, id);
            if (res.error) throw res.error;
            await renderPage(collection);
          } catch (error) {
            console.error(error);
            var content = Utils.$('#content-area');
            if (content) content.insertAdjacentHTML('afterbegin',
              '<div class="alert alert-error" role="alert">' + esc(t('admin.error')) + '</div>');
          }
        }
      });
    }
  }

  /* ---------- Événements généraux ---------- */
  function bindEvents() {
    Utils.$$('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.dataset.lang);
      });
    });

    var loginForm = Utils.$('#loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        var email = Utils.$('#login-email').value;
        var password = Utils.$('#login-password').value;
        var messageEl = Utils.$('#login-message');
        var submitBtn = Utils.$('#login-submit');

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t('admin.loggingIn');
        }
        Utils.hideMessage(messageEl);

        try {
          var session = await signIn(email, password);
          state.user = session.user;
          enterApp();
        } catch (error) {
          Utils.showMessage(messageEl, t('admin.invalid'), 'error');
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t('admin.login');
          }
        }
      });
    }

    Utils.$$('.admin-nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.editing = null;
        renderPage(btn.dataset.page);
        var sidebar = Utils.$('#admin-sidebar');
        if (sidebar) sidebar.classList.remove('open');
      });
    });

    var logoutBtn = Utils.$('#logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async function () {
        if (window.confirm(t('admin.logoutConfirm'))) {
          await signOut();
        }
      });
    }

    var navToggle = Utils.$('#admin-nav-toggle');
    var sidebar = Utils.$('#admin-sidebar');
    if (navToggle && sidebar) {
      navToggle.addEventListener('click', function () {
        var open = sidebar.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  function enterApp() {
    var emailEl = Utils.$('#admin-user-email');
    if (emailEl) emailEl.textContent = (state.user && state.user.email) || '—';
    showView('app');
    applyTranslations();
    renderPage('dashboard');
  }

  async function init() {
    currentLang = initialLang();
    applyTranslations();
    bindEvents();
    updateDemoHint();

    var session = await getSession();
    if (session) {
      state.user = session.user;
      enterApp();
    } else {
      showView('login');
    }

    if (DataService.isConfigured() && window.supabaseClient) {
      window.supabaseClient.auth.onAuthStateChange(function (event, sess) {
        if (!sess && event === 'SIGNED_OUT') showView('login');
      });
    }
  }

  window.onLanguageChange = function () {
    applyTranslations();
    if (state.user) renderPage(state.page);
  };
  window.refreshContent = function () {
    applyTranslations();
    if (state.user) renderPage(state.page);
  };

  document.addEventListener('DOMContentLoaded', init);
})();
