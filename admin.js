// admin.js — espace d'administration du Templo Árvore da Vida.
// Authentification : Supabase Auth (email + mot de passe) quand Supabase est
// configuré. Sinon, un mode démonstration local (sessionStorage) permet de
// visualiser le tableau de bord avec les données de repli de data.js.
(function () {
  'use strict';

  var cfg = window.APP_CONFIG || {};
  var esc = Utils.escapeHtml;
  var DEMO_SESSION_KEY = 'templo_demo_session';
  var DEMO_EMAIL = 'admin@temploarvoredavida.ao';
  var DEMO_PASSWORD = 'demo1234';

  var state = {
    user: null,
    page: 'dashboard'
  };

  /* ---------- Éléments ---------- */
  var views = {
    loading: function () { return Utils.$('#view-loading'); },
    login: function () { return Utils.$('#view-login'); },
    app: function () { return Utils.$('#view-app'); }
  };

  function showView(name) {
    Object.keys(views).forEach(function (key) {
      var el = views[key]();
      if (el) el.hidden = key !== name;
    });
  }

  /* ---------- Langue ---------- */
  function initialLang() {
    var saved = getSavedLang();
    if (saved) return saved;
    return cfg.defaultLanguage || 'pt';
  }

  function applyTranslations() {
    currentLang = currentLang || initialLang();
    document.documentElement.lang = currentLang === 'fr' ? 'fr' : 'pt';

    Utils.$$('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    Utils.$$('.lang-btn').forEach(function (btn) {
      var active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (state.page) {
      var titleEl = Utils.$('#page-title');
      if (titleEl) titleEl.textContent = pageTitle(state.page);
    }
  }

  function pageTitle(page) {
    var keys = {
      dashboard: 'admin.dashboardTitle',
      membres: 'admin.membersTitle',
      rapports: 'admin.reportsTitle',
      annonces: 'admin.announcementsTitle'
    };
    return t(keys[page] || 'admin.dashboardTitle');
  }

  /* ---------- Authentification ---------- */
  async function getSession() {
    if (DataService.isConfigured()) {
      var res = await window.supabaseClient.auth.getSession();
      if (res && res.data && res.data.session && res.data.session.user) {
        return { user: res.data.session.user, demo: false };
      }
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
    // Mode démonstration local
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      var user = { email: DEMO_EMAIL, id: 'demo' };
      try {
        sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
      } catch (e) { /* ignore */ }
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
    showView('login');
  }

  function updateDemoHint() {
    var hints = [Utils.$('#demo-hint'), Utils.$('#demo-banner')];
    hints.forEach(function (el) { if (el) el.hidden = DataService.isConfigured(); });

    if (!DataService.isConfigured()) {
      var emailInput = Utils.$('#login-email');
      var passInput = Utils.$('#login-password');
      if (emailInput && !emailInput.value) emailInput.value = DEMO_EMAIL;
      if (passInput && !passInput.value) passInput.value = DEMO_PASSWORD;
    }
  }

  /* ---------- Rendu des pages ---------- */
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

    var html = '';
    try {
      if (page === 'dashboard') html = await renderDashboard();
      else if (page === 'membres') html = await renderMembers();
      else if (page === 'rapports') html = await renderReports();
      else if (page === 'annonces') html = await renderAnnouncementsAdmin();
      else html = '<p class="empty">' + esc(t('admin.empty')) + '</p>';
    } catch (error) {
      console.error(error);
      html = '<div class="alert alert-error" role="alert">' + esc(t('admin.error')) + '</div>';
    }
    content.innerHTML = html;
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

  async function renderMembers() {
    var res = await DataService.select('membres', { orderBy: 'nom' });
    if (res.error) throw res.error;
    var rows = res.data || [];
    if (!rows.length) return '<p class="empty">' + esc(t('admin.empty')) + '</p>';
    return '<section class="panel"><ul class="rows">' + rows.map(function (m) {
      return '<li class="row">' +
        '<span class="row-main">' + esc(Utils.safe(m.nom)) + '</span>' +
        '<span class="row-side badge-soft">' + esc(Utils.safe(m.departement)) + '</span>' +
        '</li>';
    }).join('') + '</ul></section>';
  }

  async function renderReports() {
    var res = await DataService.select('rapports', { orderBy: 'nom' });
    if (res.error) throw res.error;
    var rows = res.data || [];
    if (!rows.length) return '<p class="empty">' + esc(t('admin.empty')) + '</p>';
    return '<section class="panel"><ul class="rows">' + rows.map(function (r) {
      return '<li class="row"><span class="row-main">' + esc(Utils.safe(r.nom)) + '</span></li>';
    }).join('') + '</ul></section>';
  }

  async function renderAnnouncementsAdmin() {
    var res = await DataService.select('annonces', { orderBy: 'created_at', ascending: false });
    if (res.error) throw res.error;
    var rows = res.data || [];
    if (!rows.length) return '<p class="empty">' + esc(t('admin.empty')) + '</p>';
    return '<section class="panel"><ul class="rows">' + rows.map(function (a) {
      var date = Utils.formatDate(a.created_at, currentLang);
      return '<li class="row">' +
        '<span class="row-main">' + esc(Utils.safe(a.titre)) + '</span>' +
        (date ? '<span class="row-side">' + esc(date) + '</span>' : '') +
        '</li>';
    }).join('') + '</ul></section>';
  }

  /* ---------- Événements ---------- */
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

        if (!DataService.isConfigured() && !(email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD)) {
          // en l'absence de Supabase, signaler si un projet réel est attendu
        }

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

    // réagir aux changements de session Supabase (expiration, déconnexion)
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
