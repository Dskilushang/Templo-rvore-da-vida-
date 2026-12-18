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
      generation: '4ª Geração',
      fullName: 'Templo Árvore da Vida — 4ª Geração (T.A.V.)',
      sigle: 'T.A.V.',
      sigleFull: 'T.A.V. — 4ª Geração',
      confession: 'Igreja Kimbanguista',
      country: 'Angola',
      city: 'Luanda',
      municipality: 'Kilamba Kiaxi',
      neighbourhood: 'Calemba 2',
      landmark: 'junto à PEP',
      address: 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola',
      phone: '931 089 204',
      phones: ['931 089 204', '921 227 093', '948 226 809', '945 125 149'],
      email: 'temploarvordavida@gmail.com',
      leader: 'Papa Simão Kimbangu Kiangani',
      slogan: 'Bolingo · Mibéko · Misala',
      verse: 'Apocalipse 22:14',
      logo: 'assets/img/logo-templo-arvore-da-vida.png',
      logoWebp: 'assets/img/logo-templo-arvore-da-vida.webp',
      poster: 'assets/img/cartaz-oficial.jpg',
      // Langues proposées dans le sélecteur. Le portugais est la langue par défaut.
      languages: ['pt', 'fr', 'kg', 'ln']
    },

    // Programme hebdomadaire des cultes (source : cartaz officiel de l'église).
    // Les codes de jour suivent la norme anglais (MON..SUN).
    schedule: [
      { jour: 'TUE', heure: 'Noite toda', titre: 'Noite da Intercessão' },
      { jour: 'WED', heure: '09:00 – 12:00', titre: 'Dia das Mamã Muilu' },
      { jour: 'THU', heure: '09:00 – 15:00', titre: 'Consulta Profética' },
      { jour: 'FRI', heure: '16:00 – 18:00', titre: 'Culto de Combate Espiritual' },
      { jour: 'SAT', heure: 'A definir', titre: 'Ensaios, reunião, preparativos' },
      { jour: 'SUN', heure: '09:00 – 14:00', titre: 'Culto de Louvor e Adoração' }
    ],

    // Dons et offrandes : IBAN, Multicaixa et autres moyens seront renseignés
    // manuellement après la finalisation du site. Laisser `methods` vide
    // affiche simplement le message `donations.empty`.
    donations: {
      enabled: true,
      methods: []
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
