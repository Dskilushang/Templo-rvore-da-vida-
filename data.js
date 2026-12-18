// data.js — données de démonstration / repli.
// Utilisées UNIQUEMENT quand Supabase n'est pas configuré ou injoignable,
// pour que le site vitrine reste présentable et que le dashboard soit
// testable hors ligne. Les vraies données vivent dans Supabase
// (voir supabase/migrations et README.md).
// Jours : codes au format anglais (MON..SUN) — MER/JEU/VEN/DIM restent
// acceptés par Utils.dayLabel pour compatibilité avec les données existantes.

const FALLBACK_DATA = {
  membres: [
    { id: 1, nom: 'Jean M.', departement: 'Chorale' },
    { id: 2, nom: 'Marie K.', departement: 'Finances' },
    { id: 3, nom: 'Pierre N.', departement: 'PAGAS' },
    { id: 4, nom: 'Lucie T.', departement: 'Conseil des sages' },
    { id: 5, nom: 'Paul R.', departement: 'Chorale' },
    { id: 6, nom: 'Anne S.', departement: 'PAGAS' },
    { id: 7, nom: 'David L.', departement: 'Finances' },
    { id: 8, nom: 'Sarah B.', departement: 'Conseil des sages' }
  ],
  activites: [
    { id: 1, jour: 'TUE', heure: 'Noite toda', titre: 'Noite da Intercessão' },
    { id: 2, jour: 'WED', heure: '09:00 – 12:00', titre: 'Dia das Mamã Muilu' },
    { id: 3, jour: 'THU', heure: '09:00 – 15:00', titre: 'Consulta Profética' },
    { id: 4, jour: 'FRI', heure: '16:00 – 18:00', titre: 'Culto de Combate Espiritual' },
    { id: 5, jour: 'SAT', heure: 'A definir', titre: 'Ensaios, reunião, preparativos' },
    { id: 6, jour: 'SUN', heure: '09:00 – 14:00', titre: 'Culto de Louvor e Adoração' }
  ],
  rapports: [
    { id: 1, nom: 'Rapport Chorale – Avril 2025' },
    { id: 2, nom: 'Rapport Intercession – Avril 2025' },
    { id: 3, nom: 'Rapport Finances – Avril 2025' },
    { id: 4, nom: 'Rapport Action Sociale – Avril 2025' },
    { id: 5, nom: 'Rapport Jeunesse – Avril 2025' }
  ],
  departements: [
    { id: 1, nom: 'PAGAS' },
    { id: 2, nom: 'Chorale' },
    { id: 3, nom: 'Finances' },
    { id: 4, nom: 'Conseil des sages' },
    { id: 5, nom: 'Jeunesse' },
    { id: 6, nom: 'Action Sociale' },
    { id: 7, nom: 'Intercession' }
  ],
  annonces: [
    { id: 1, titre: 'Réunion des sages le 15 mai', created_at: '2025-05-01T08:00:00Z' },
    { id: 2, titre: 'Collecte spéciale pour les orphelins', created_at: '2025-05-03T08:00:00Z' },
    { id: 3, titre: 'Retraite spirituelle du 20 au 22 juin', created_at: '2025-05-10T08:00:00Z' }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = FALLBACK_DATA;
}
