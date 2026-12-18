// site.js — logique de la page publique du Templo Árvore da Vida.
(function () {
  'use strict';

  var cfg = window.APP_CONFIG || {};
  var church = cfg.church || {};
  var esc = Utils.escapeHtml;

  /* ---------- Langue ---------- */
  function initialLang() {
    var allowed = (cfg.church && cfg.church.languages) || null;
    var search = (typeof window !== 'undefined' && window.location) ? window.location.search : '';
    return resolveInitialLang(search, getSavedLang(), allowed, cfg.defaultLanguage || 'pt');
  }

  function applyStaticTranslations() {
    currentLang = currentLang || initialLang();
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute('data-lang', currentLang);
    document.title = t('meta.description').split(' — ')[0] + ' — ' +
      (currentLang === 'pt' ? 'Igreja Kimbanguista em Calemba 2, Luanda'
        : currentLang === 'fr' ? 'Église kimbanguiste à Calemba 2, Luanda'
        : 'Calemba 2, Luanda');

    Utils.$$('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    Utils.$$('.lang-btn').forEach(function (btn) {
      var active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var meta = Utils.$('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('meta.description'));

    renderContactInfo();
    renderAbout();
    renderGallery();
    renderDonations();
    renderLangPicker();
  }

  /* ---------- Bandeau de choix de langue (première visite) ---------- */
  function hasChosenLanguage() {
    if (getSavedLang()) return true;
    try {
      var search = (window.location && window.location.search) || '';
      var match = /[?&]lang=([^&]+)/i.exec(search);
      if (!match) return false;
      var lang = decodeURIComponent(match[1]).toLowerCase();
      var allowed = (cfg.church && cfg.church.languages) || SUPPORTED_LANGS;
      return allowed.indexOf(lang) !== -1 && !!translations[lang];
    } catch (e) {
      return false;
    }
  }

  function renderLangPicker() {
    var picker = Utils.$('#lang-picker');
    if (!picker) return;
    var title = Utils.$('#lang-picker-title');
    var sub = Utils.$('#lang-picker-sub');
    var dismiss = Utils.$('#lang-picker-dismiss');
    if (title) title.textContent = t('picker.title');
    if (sub) sub.textContent = t('picker.subtitle');
    if (dismiss) {
      dismiss.setAttribute('title', t('picker.confirm'));
      dismiss.setAttribute('aria-label', t('picker.confirm'));
    }
    picker.hidden = hasChosenLanguage();
    Utils.$$('.lang-pill', picker).forEach(function (pill) {
      pill.classList.toggle('active', pill.dataset.pick === currentLang);
    });
  }

  function bindLangPicker() {
    var picker = Utils.$('#lang-picker');
    if (!picker) return;
    Utils.$$('.lang-pill', picker).forEach(function (pill) {
      pill.addEventListener('click', function () {
        setLanguage(pill.dataset.pick);
      });
    });
    var dismiss = Utils.$('#lang-picker-dismiss');
    if (dismiss) {
      dismiss.addEventListener('click', function () {
        // Le visiteur confirme le portugais par défaut : on enregistre son choix.
        setLanguage('pt');
      });
    }
  }

  function refreshContent() {
    applyStaticTranslations();
    renderActivities();
    renderAnnouncements();
    renderDepartments();
  }

  /* ---------- Dons ---------- */
  function renderDonations() {
    var mount = Utils.$('#donations-list');
    if (!mount) return;
    var cfgDon = cfg.donations || {};
    var methods = Array.isArray(cfgDon.methods) ? cfgDon.methods : [];
    var section = Utils.$('#donations');
    if (cfgDon.enabled === false) {
      if (section) section.hidden = true;
      return;
    }
    if (section) section.hidden = false;
    if (!methods.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('donations.empty')) + '</p>';
      return;
    }
    mount.innerHTML = methods.map(function (m) {
      return '<article class="donation-card card card-soft">' +
        '<h3>' + esc(Utils.safe(m.label)) + '</h3>' +
        '<p class="donation-value">' + esc(Utils.safe(m.value)) + '</p>' +
        (m.note ? '<p class="donation-note">' + esc(m.note) + '</p>' : '') +
        '</article>';
    }).join('');
  }

  /* ---------- Coordonnées ---------- */
  function renderContactInfo() {
    var address = church.address || 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola';
    var heroAddress = Utils.$('#hero-address');
    if (heroAddress) heroAddress.textContent = address;
    var contactAddress = Utils.$('#contact-address');
    if (contactAddress) contactAddress.textContent = address;

    var phonesEl = Utils.$('#contact-phones');
    if (phonesEl) {
      var phones = Array.isArray(church.phones) && church.phones.length
        ? church.phones
        : (church.phone ? [church.phone] : []);
      phonesEl.innerHTML = phones.map(function (phone) {
        var digits = String(phone).replace(/\s+/g, '');
        return '<a class="phone-link" href="tel:' + esc(digits) + '">' + esc(phone) + '</a>';
      }).join('<span class="phone-sep" aria-hidden="true"> · </span>');
    }
    var mail = Utils.$('#contact-email-link');
    if (mail && church.email) {
      mail.textContent = church.email;
      mail.setAttribute('href', 'mailto:' + church.email);
    }
  }

  /* ---------- À propos ---------- */
  function renderAbout() {
    var identity = Utils.$('#identity-list');
    if (identity) {
      var rows = t('about.identity') || [];
      identity.innerHTML = rows.map(function (row) {
        return '<div class="identity-row"><dt>' + esc(row.label) + '</dt><dd>' + esc(row.value) + '</dd></div>';
      }).join('');
    }

    var values = Utils.$('#values-grid');
    if (values) {
      var items = t('about.values') || [];
      values.innerHTML = items.map(function (item, index) {
        return '<article class="card value-card">' +
          '<span class="value-index" aria-hidden="true">0' + (index + 1) + '</span>' +
          '<h4>' + esc(item.title) + '</h4>' +
          '<p>' + esc(item.text) + '</p>' +
          '</article>';
      }).join('');
    }
  }

  /* ---------- Activités ---------- */
  async function renderActivities() {
    var mount = Utils.$('#activities-list');
    if (!mount) return;
    mount.innerHTML = '<p class="empty">' + esc(t('admin.loading')) + '</p>';

    var res = await DataService.select('activites');
    var rows = (res.fallback && Array.isArray(cfg.schedule)) ? cfg.schedule : (res.data || []);
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('activities.empty')) + '</p>';
      return;
    }
    mount.innerHTML = rows.map(function (a) {
      return '<article class="schedule-item">' +
        '<span class="schedule-day">' + esc(Utils.dayLabel(a.jour)) + '</span>' +
        '<span class="schedule-time">' + esc(Utils.safe(a.heure)) + '</span>' +
        '<span class="schedule-title">' + esc(Utils.safe(a.titre)) + '</span>' +
        '</article>';
    }).join('');
  }

  /* ---------- Annonces ---------- */
  async function renderAnnouncements() {
    var mount = Utils.$('#announcements-list');
    if (!mount) return;
    var res = await DataService.select('annonces', { orderBy: 'created_at', ascending: false });
    var rows = res.data || [];
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('announcements.empty')) + '</p>';
      return;
    }
    mount.innerHTML = rows.map(function (a) {
      var date = Utils.formatDate(a.created_at, currentLang);
      return '<article class="announcement card">' +
        '<span class="announcement-dot" aria-hidden="true"></span>' +
        '<div><h4>' + esc(Utils.safe(a.titre)) + '</h4>' +
        (date ? '<time datetime="' + esc(a.created_at) + '">' + esc(date) + '</time>' : '') +
        '</div></article>';
    }).join('');
  }

  /* ---------- Départements ---------- */
  async function renderDepartments() {
    var mount = Utils.$('#departments-list');
    if (!mount) return;
    var res = await DataService.select('departements', { orderBy: 'nom' });
    var rows = res.data || [];
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('departments.empty')) + '</p>';
      return;
    }
    mount.innerHTML = rows.map(function (d) {
      return '<span class="chip">' + esc(Utils.safe(d.nom)) + '</span>';
    }).join('');
  }

  /* ---------- Galerie ---------- */
  function renderGallery() {
    var mount = Utils.$('#gallery-grid');
    if (!mount) return;
    var items = t('gallery.items') || [];
    mount.innerHTML = items.map(function (item, i) {
      return '<article class="gallery-card gallery-' + (i + 1) + '">' +
        '<div class="gallery-art" aria-hidden="true"></div>' +
        '<h4>' + esc(item.title) + '</h4>' +
        '<p>' + esc(item.text) + '</p>' +
        '</article>';
    }).join('');
  }

  /* ---------- Contact ---------- */
  function bindContactForm() {
    var form = Utils.$('#contactForm');
    if (!form) return;
    var messageEl = Utils.$('#form-message');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // honeypot : si rempli, on ignore silencieusement
      var honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value.trim() !== '') {
        Utils.showMessage(messageEl, t('contact.success'), 'success');
        form.reset();
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var endpoint = (cfg.contactForm && cfg.contactForm.endpoint) || '';
      var formLang = form.querySelector('[name="lang"]');
      if (formLang) formLang.value = currentLang;
      if (!endpoint) {
        Utils.showMessage(messageEl, t('contact.error'), 'error');
        return;
      }

      var originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('contact.sending');
      }

      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) throw new Error('server');
          Utils.showMessage(messageEl, t('contact.success'), 'success');
          form.reset();
        })
        .catch(function () {
          Utils.showMessage(messageEl, t('contact.error'), 'error');
        })
        .then(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel || t('contact.send');
          }
        });
    });
  }

  /* ---------- Navigation mobile ---------- */
  function bindNav() {
    var toggle = Utils.$('#nav-toggle');
    var nav = Utils.$('#primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function bindLang() {
    Utils.$$('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.dataset.lang);
      });
    });
  }

  function bindYear() {
    var year = Utils.$('#footer-year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Init ---------- */
  window.onLanguageChange = function () {
    applyStaticTranslations();
    renderActivities();
    renderAnnouncements();
    renderDepartments();
    renderDonations();
  };

  document.addEventListener('DOMContentLoaded', function () {
    currentLang = initialLang();
    applyStaticTranslations();
    bindLang();
    bindLangPicker();
    bindNav();
    bindYear();
    bindContactForm();
    renderActivities();
    renderAnnouncements();
    renderDepartments();
  });
})();
