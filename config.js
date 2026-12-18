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
    siteShortName: 'T.A.V.',
    siteUrl: 'https://templo-arvore-da-vida.vercel.app',

    church: {
      name: 'Templo Árvore da Vida',
      sigle: 'T.A.V.',
      generation: 'Quarta Geração',
      sigleFull: 'T.A.V. — Q.G.',
      fullName: 'Templo Árvore da Vida — Quarta Geração (T.A.V. — Q.G.)',
      confession: 'Igreja Kimbanguista',
      country: 'Angola',
      city: 'Luanda',
      municipality: 'Kilamba Kiaxi',
      neighbourhood: 'Calemba 2',
      landmark: 'junto à PEP',
      address: 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola',
      phone: '+244 999 999 999', // TODO: remplacer par le numéro officiel
      email: 'contacto@temploarvoredavida.ao', // TODO: adresse officielle
      leader: 'Papa Simon Kimbangu Kiangani',
      slogan: 'Bolingo · Mibéko · Misala',
      // Langues proposées dans le sélecteur. Le portugais est la langue par défaut.
      languages: ['pt', 'fr', 'kg', 'ln']
    },

    // Ofertas e dons — informations à compléter par la communauté.
    // Chaque méthode s'affiche dans la section « Dons » de la vitrine.
    donations: {
      enabled: true,
      methods: [
        { label: 'Transferência bancária (IBAN)', value: 'AO00 0000 0000 0000 0000 0', note: 'A confirmar' }, // TODO
        { label: 'Multicaixa Express', value: '+244 999 999 999', note: 'A confirmar' }, // TODO
        { label: 'Dinheiro / presencial', value: 'Nos cultos, em Calemba 2', note: '' }
      ]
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
