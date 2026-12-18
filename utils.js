// utils.js — utilitaires partagés (échappement HTML, formatage, DOM).

const Utils = {
  /**
   * Échappe une valeur avant toute interpolation dans du HTML.
   * À utiliser SYSTÉMATIQUEMENT pour les données venant de la base.
   */
  escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value).replace(
      /[&<>"']/g,
      function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      }
    );
  },

  /** Retourne une valeur sûre ou un texte de repli. */
  safe(value, fallback) {
    if (value === null || value === undefined || value === '') {
      return fallback === undefined ? '' : fallback;
    }
    return value;
  },

  /** Formate une date ISO en date lisible (pt/fr). */
  formatDate(iso, lang) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'pt-PT', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return d.toISOString().slice(0, 10);
    }
  },

  /** Traduit un code jour (MER/JEU/VEN/DIM ou MON..SUN). */
  dayLabel(code, lang) {
    var dict = translations[lang || currentLang].activities.days;
    var key = String(code || '').trim().toUpperCase();
    return dict[key] || code || '';
  },

  /** Sélectionne un élément sans planter s'il est absent. */
  $(selector, root) {
    return (root || document).querySelector(selector);
  },

  $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  },

  /** Affiche un message accessible dans un conteneur. */
  showMessage(el, text, type) {
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    el.dataset.type = type || 'info';
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  },

  hideMessage(el) {
    if (!el) return;
    el.hidden = true;
    el.textContent = '';
    delete el.dataset.type;
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Utils;
}
