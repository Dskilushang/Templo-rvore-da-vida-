// config.js — point unique de configuration du site.
//
// Toutes les valeurs sont surchargeables sans toucher au code :
// créez un fichier `config.local.js` (non versionné) qui redéfinit
// `window.APP_CONFIG` avant le chargement de ce fichier.
// La clé Supabase « publishable » n'est PAS un secret : la protection
// des données repose sur les politiques RLS définies dans supabase/migrations.

window.APP_CONFIG = Object.assign(
  {
    siteName: 'Templo Árvore da Vida',
    siteShortName: 'Árvore da Vida',
    siteUrl: 'https://templo-arvore-da-vida.vercel.app',

    church: {
      name: 'Templo Árvore da Vida',
      fullName: 'Igreja Kimbanguista — Templo Árvore da Vida',
      country: 'Angola',
      city: 'Luanda',
      municipality: 'Kilamba Kiaxi',
      neighbourhood: 'Calemba 2',
      landmark: 'junto à PEP',
      address: 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola',
      phone: '+244 999 999 999', // TODO: remplacer par le numéro officiel
      email: 'contacto@temploarvoredavida.ao', // TODO: adresse officielle
      leader: 'Papa Simon Kimbangu Kiangani',
      languages: ['pt', 'fr']
    },

    supabase: {
      url: 'https://fticplakkqyyyahnbqng.supabase.co',
      anonKey: 'sb_publishable_Ncg05nIR1EqosVpq_BHmAg_BeHA5avS'
    },

    contactForm: {
      // Endpoint Formspree du formulaire de contact.
      endpoint: 'https://formspree.io/f/xkjnqypy'
    },

    defaultLanguage: 'pt'
  },
  window.APP_CONFIG || {}
);
