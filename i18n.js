// i18n.js — dictionnaire multilingue.
// Langue principale : portugais (Angola). Langues optionnelles : français,
// kikongo et lingala (traductions en cours de validation par la communauté).
// Toute chaîne affichée à l'utilisateur passe par `t()` ou par une entrée ci-dessous.
// Si une clé manque dans la langue active, le portugais sert de repli.

const translations = {
  pt: {
    meta: {
      description:
        'Templo Árvore da Vida — Igreja Kimbanguista em Calemba 2, junto à PEP, Kilamba Kiaxi, Luanda, Angola. Fé, partilha e crescimento espiritual.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'da Vida',
      tagline: 'Igreja Kimbanguista · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Início',
      about: 'Sobre nós',
      activities: 'Actividades',
      announcements: 'Anúncios',
      departments: 'Departamentos',
      gallery: 'Galeria',
      donations: 'Dons',
      contact: 'Contacto',
      dashboard: 'Painel',
      members: 'Membros',
      reports: 'Relatórios',
      settings: 'Configurações',
      logout: 'Sair',
      admin: 'Área reservada',
      memberArea: 'Área do membro'
    },
    langNames: { pt: 'Português', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    picker: {
      title: 'Escolha a sua língua',
      subtitle: 'O site está em português por defeito. Escolha a língua que prefere para continuar.',
      confirm: 'Continuar em português',
      change: 'Mudar de língua'
    },
    hero: {
      badge: 'Igreja Kimbanguista em Angola',
      title: 'Um lugar de fé, partilha e crescimento espiritual',
      subtitle:
        'Bem-vindo ao Templo Árvore da Vida, em Calemba 2, junto à PEP — uma comunidade viva que caminha sob a direção do Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Descobrir a igreja',
      ctaSecondary: 'Ver actividades',
      locationLabel: 'Onde estamos',
      verse: 'Apocalipse 22:14'
    },
    about: {
      title: 'Sobre nós',
      lead:
        'O Templo Árvore da Vida é uma comunidade da Igreja Kimbanguista em Angola, reunida em Calemba 2, junto à PEP, no município do Kilamba Kiaxi, em Luanda.',
      historyTitle: 'A nossa história',
      history:
        'A Igreja Kimbanguista nasceu do ministério do profeta Simão Kimbangu, em Nkamba, e está presente em Angola há décadas. O Templo Árvore da Vida é uma das comunidades que vivem esta fé em Luanda, em comunhão com a Igreja e sob a direção espiritual do Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Os nossos valores',
      values: [
        { title: 'Bolingo — Amor', text: 'Acolher cada pessoa com o cuidado e a ternura do Evangelho.' },
        { title: 'Mibéko — Mandamentos', text: 'Caminhar juntos na fidelidade aos mandamentos de Deus.' },
        { title: 'Misala — Obras', text: 'Servir a comunidade com obras concretas de fé e solidariedade.' }
      ],
      identityTitle: 'A nossa identidade',
      identity: [
        { label: 'Nome', value: 'Templo Árvore da Vida — 4ª Geração (T.A.V.)' },
        { label: 'Confissão', value: 'Igreja Kimbanguista' },
        { label: 'Direcção espiritual', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Localização', value: 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda' },
        { label: 'País', value: 'Angola' },
        { label: 'Lema', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Actividades e horários',
      subtitle: 'Encontros regulares da nossa comunidade.',
      empty: 'Nenhuma actividade publicada de momento.',
      days: {
        MON: 'Segunda', TUE: 'Terça', WED: 'Quarta', THU: 'Quinta', FRI: 'Sexta', SAT: 'Sábado', SUN: 'Domingo',
        MER: 'Quarta', JEU: 'Quinta', VEN: 'Sexta', DIM: 'Domingo'
      }
    },
    announcements: {
      title: 'Anúncios',
      subtitle: 'As últimas novidades da comunidade.',
      empty: 'Nenhum anúncio publicado de momento.'
    },
    departments: {
      title: 'Departamentos',
      subtitle: 'Os ministérios que animam a vida da igreja.',
      empty: 'Nenhum departamento registado de momento.'
    },
    gallery: {
      title: 'Galeria',
      subtitle: 'Momentos da nossa comunidade.',
      items: [
        { title: 'Culto de louvor e adoração', text: 'Celebração com coral e orquestra.' },
        { title: 'Acção social', text: 'Distribuição de alimentos aos mais necessitados.' },
        { title: 'Retiro espiritual', text: 'Fim de semana de oração e meditação.' },
        { title: 'Conferência bíblica', text: 'Ensino sobre as profecias.' }
      ]
    },
    donations: {
      title: 'Dons e ofertas',
      subtitle: 'A sua contribuição sustenta as obras da comunidade e a acção social.',
      methodsTitle: 'Formas de contribuir',
      note: 'Para ofertas em dinheiro, dirija-se à secretaria nos dias de culto.',
      empty: 'As formas de contribuição serão publicadas em breve.'
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Fale connosco ou visite-nos em Calemba 2.',
      nom: 'O seu nome',
      email: 'O seu email',
      message: 'A sua mensagem',
      send: 'Enviar mensagem',
      sending: 'A enviar…',
      address: 'Endereço',
      phone: 'Telefone',
      emailLabel: 'Email',
      success: 'A sua mensagem foi enviada com sucesso. Responderemos em breve.',
      error: 'Ocorreu um erro ao enviar. Tente novamente.'
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      madeWith: 'Comunidade viva, ao serviço de Calemba 2.'
    },
    admin: {
      loginTitle: 'Área reservada',
      loginSubtitle: 'Entre com as suas credenciais de administrador.',
      email: 'Email',
      password: 'Palavra-passe',
      login: 'Entrar',
      loggingIn: 'A entrar…',
      invalid: 'Credenciais inválidas. Tente novamente.',
      backToSite: 'Voltar ao site',
      dashboardTitle: 'Painel',
      welcome: 'Bem-vindo',
      stats: {
        members: 'Membros totais',
        activities: 'Actividades este mês',
        reports: 'Relatórios em espera',
        announcements: 'Anúncios activos'
      },
      nextActivities: 'Próximas actividades',
      recentReports: 'Relatórios recentes',
      membersTitle: 'Membros',
      reportsTitle: 'Relatórios',
      announcementsTitle: 'Anúncios',
      newLabel: 'Adicionar',
      editLabel: 'Editar',
      deleteLabel: 'Eliminar',
      saveLabel: 'Guardar',
      cancelLabel: 'Cancelar',
      confirmDelete: 'Eliminar este registo?',
      saved: 'Registo guardado.',
      deleted: 'Registo eliminado.',
      loading: 'A carregar…',
      empty: 'Sem dados.',
      notConfigured: 'Supabase não está configurado.',
      error: 'Erro ao carregar os dados. Tente novamente.',
      logoutConfirm: 'Deseja terminar sessão?',
      demoMode: 'Modo demonstração — dados locais, sem ligação ao Supabase. As alterações não são guardadas.',
      accessDenied: 'É necessário iniciar sessão para aceder a esta área.'
    }
  },

  fr: {
    meta: {
      description:
        'Templo Árvore da Vida — Église kimbanguiste à Calemba 2, près de la PEP, Kilamba Kiaxi, Luanda, Angola. Foi, partage et croissance spirituelle.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'de la Vie',
      tagline: 'Église kimbanguiste · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      activities: 'Activités',
      announcements: 'Annonces',
      departments: 'Départements',
      gallery: 'Galerie',
      donations: 'Dons',
      contact: 'Contact',
      dashboard: 'Tableau de bord',
      members: 'Membres',
      reports: 'Rapports',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      admin: 'Espace réservé',
      memberArea: 'Espace membre'
    },
    langNames: { pt: 'Portugais', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    picker: {
      title: 'Choisissez votre langue',
      subtitle: 'Le site est en portugais par défaut. Choisissez la langue que vous préférez pour continuer.',
      confirm: 'Continuer en portugais',
      change: 'Changer de langue'
    },
    hero: {
      badge: 'Église kimbanguiste en Angola',
      title: 'Un lieu de foi, de partage et de croissance spirituelle',
      subtitle:
        'Bienvenue au Templo Árvore da Vida, à Calemba 2, près de la PEP — une communauté vivante qui marche sous la direction du Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Découvrir l\'église',
      ctaSecondary: 'Voir les activités',
      locationLabel: 'Où nous trouver',
      verse: 'Apocalypse 22:14'
    },
    about: {
      title: 'À propos',
      lead:
        'Le Templo Árvore da Vida est une communauté de l\'Église kimbanguiste en Angola, réunie à Calemba 2, près de la PEP, dans la municipalité de Kilamba Kiaxi, à Luanda.',
      historyTitle: 'Notre histoire',
      history:
        'L\'Église kimbanguiste est née du ministère du prophète Simão Kimbangu, à Nkamba, et est présente en Angola depuis des décennies. Le Templo Árvore da Vida est l\'une des communautés qui vivent cette foi à Luanda, en communion avec l\'Église et sous la direction spirituelle du Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Nos valeurs',
      values: [
        { title: 'Bolingo — Amour', text: 'Accueillir chaque personne avec la sollicitude et la tendresse de l\'Évangile.' },
        { title: 'Mibéko — Commandements', text: 'Marcher ensemble dans la fidélité aux commandements de Dieu.' },
        { title: 'Misala — Œuvres', text: 'Servir la communauté par des œuvres concrètes de foi et de solidarité.' }
      ],
      identityTitle: 'Notre identité',
      identity: [
        { label: 'Nom', value: 'Templo Árvore da Vida — 4ª Génération (T.A.V.)' },
        { label: 'Confession', value: 'Église kimbanguiste' },
        { label: 'Direction spirituelle', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Localisation', value: 'Calemba 2, près de la PEP — Kilamba Kiaxi, Luanda' },
        { label: 'Pays', value: 'Angola' },
        { label: 'Devise', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Activités et horaires',
      subtitle: 'Les rencontres régulières de notre communauté.',
      empty: 'Aucune activité publiée pour le moment.',
      days: {
        MON: 'Lundi', TUE: 'Mardi', WED: 'Mercredi', THU: 'Jeudi', FRI: 'Vendredi', SAT: 'Samedi', SUN: 'Dimanche',
        MER: 'Mercredi', JEU: 'Jeudi', VEN: 'Vendredi', DIM: 'Dimanche'
      }
    },
    announcements: {
      title: 'Annonces',
      subtitle: 'Les dernières nouvelles de la communauté.',
      empty: 'Aucune annonce publiée pour le moment.'
    },
    departments: {
      title: 'Départements',
      subtitle: 'Les ministères qui animent la vie de l\'église.',
      empty: 'Aucun département enregistré pour le moment.'
    },
    gallery: {
      title: 'Galerie',
      subtitle: 'Des moments de notre communauté.',
      items: [
        { title: 'Culte de louange et d\'adoration', text: 'Célébration avec chorale et orchestre.' },
        { title: 'Action sociale', text: 'Distribution de nourriture aux plus démunis.' },
        { title: 'Retraite spirituelle', text: 'Week-end de prière et de méditation.' },
        { title: 'Conférence biblique', text: 'Enseignement sur les prophéties.' }
      ]
    },
    donations: {
      title: 'Dons et offrandes',
      subtitle: 'Votre contribution soutient les œuvres de la communauté et l\'action sociale.',
      methodsTitle: 'Moyens de contribuer',
      note: 'Pour les offrandes en espèces, adressez-vous au secrétariat les jours de culte.',
      empty: 'Les modalités de contribution seront publiées prochainement.'
    },
    contact: {
      title: 'Contact',
      subtitle: 'Parlez-nous ou venez nous voir à Calemba 2.',
      nom: 'Votre nom',
      email: 'Votre email',
      message: 'Votre message',
      send: 'Envoyer le message',
      sending: 'Envoi en cours…',
      address: 'Adresse',
      phone: 'Téléphone',
      emailLabel: 'Email',
      success: 'Votre message a été envoyé avec succès. Nous vous répondrons bientôt.',
      error: 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.'
    },
    footer: {
      rights: 'Tous droits réservés.',
      madeWith: 'Une communauté vivante, au service de Calemba 2.'
    },
    admin: {
      loginTitle: 'Espace réservé',
      loginSubtitle: 'Connectez-vous avec vos identifiants administrateur.',
      email: 'Email',
      password: 'Mot de passe',
      login: 'Se connecter',
      loggingIn: 'Connexion…',
      invalid: 'Identifiants invalides. Veuillez réessayer.',
      backToSite: 'Retour au site',
      dashboardTitle: 'Tableau de bord',
      welcome: 'Bienvenue',
      stats: {
        members: 'Membres totaux',
        activities: 'Activités ce mois',
        reports: 'Rapports en attente',
        announcements: 'Annonces actives'
      },
      nextActivities: 'Prochaines activités',
      recentReports: 'Rapports récents',
      membersTitle: 'Membres',
      reportsTitle: 'Rapports',
      announcementsTitle: 'Annonces',
      newLabel: 'Ajouter',
      editLabel: 'Modifier',
      deleteLabel: 'Supprimer',
      saveLabel: 'Enregistrer',
      cancelLabel: 'Annuler',
      confirmDelete: 'Supprimer cet enregistrement ?',
      saved: 'Enregistré.',
      deleted: 'Supprimé.',
      loading: 'Chargement…',
      empty: 'Aucune donnée.',
      notConfigured: 'Supabase n\'est pas configuré.',
      error: 'Erreur lors du chargement des données. Veuillez réessayer.',
      logoutConfirm: 'Voulez-vous vraiment vous déconnecter ?',
      demoMode: 'Mode démonstration — données locales, sans connexion à Supabase. Les modifications ne sont pas enregistrées.',
      accessDenied: 'Vous devez vous connecter pour accéder à cet espace.'
    }
  },

  // ------------------------------------------------------------
  // Kikongo (langue optionnelle — à valider par la communauté)
  // ------------------------------------------------------------
  kg: {
    meta: {
      description:
        'Templo Árvore da Vida — Nzo ya Nzambi Kimbanguiste, Calemba 2, pene na PEP, Kilamba Kiaxi, Luanda, Angola.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'da Vida',
      tagline: 'Nzo ya Nzambi · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Kutanga',
      about: 'Mambu ma beto',
      activities: 'Misala',
      announcements: 'Nsangu',
      departments: 'Bibundu',
      gallery: 'Bifwanisu',
      donations: 'Makabu',
      contact: 'Kusolusana',
      dashboard: 'Kizandu kia kiyangili',
      members: 'Bantu ba nzo ya Nzambi',
      reports: 'Mikanda',
      settings: 'Bibongisilu',
      logout: 'Basika',
      admin: 'Kizandu kia bakani',
      memberArea: 'Kizandu kia bantu'
    },
    langNames: { pt: 'Português', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    picker: {
      title: 'Songa ndínga aku',
      subtitle: 'Site kele na português. Songa ndínga oyo nge zolaka.',
      confirm: 'Kumina na português',
      change: 'Soa ndínga'
    },
    hero: {
      badge: 'Nzo ya Nzambi Kimbanguiste — Angola',
      title: 'Kisika kia lukwikilu, kia kukabana mpi kia kulunda moyo',
      subtitle:
        'Mbote! Wiza mbote na Templo Árvore da Vida, ku Calemba 2, pene na PEP — nzo ya Nzambi kia bantu ya moyo, ke kwenda na lutwadisu lua Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Zaba nzo ya Nzambi',
      ctaSecondary: 'Tala misala',
      locationLabel: 'Kwisina beto',
      verse: 'Apocalipse 22:14'
    },
    about: {
      title: 'Mambu ma beto',
      lead:
        'Templo Árvore da Vida ke nzo ya Nzambi Kimbanguiste na Angola, ke vukana ku Calemba 2, pene na PEP, mu Kilamba Kiaxi, Luanda.',
      historyTitle: 'Mambu ma ntama',
      history:
        'Nzo ya Nzambi Kimbanguiste kubutukidi mu kisalu kia profeta Simão Kimbangu, ku Nkamba, mpi kele na Angola bamvula mingi. Templo Árvore da Vida ke nzo ya Nzambi mosi ya bantu ke zingila lukwikilu lua mu Luanda, mu kimvuka kia Nzo ya Nzambi mpi na lutwadisu lua Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Mpila zeto',
      values: [
        { title: 'Bolingo — Zola', text: 'Kubaka bantu yonso na zola mpi na mbotama ya Evanzelo.' },
        { title: 'Mibéko — Bikomandama', text: 'Kutambula kumosi mu kukwikila bikomandama bia Nzambi.' },
        { title: 'Misala — Bisalu', text: 'Kusadisa bantu ya nzo ya Nzambi na bisalu bia kieleka mpi bia lusakumunu.' }
      ],
      identityTitle: 'Kizina kieto',
      identity: [
        { label: 'Nkumbu', value: 'Templo Árvore da Vida — 4ª Geração (T.A.V.)' },
        { label: 'Lukwikilu', value: 'Nzo ya Nzambi Kimbanguiste' },
        { label: 'Lutwadisu lua moyo', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Kisika', value: 'Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda' },
        { label: 'Nsi', value: 'Angola' },
        { label: 'Lema', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Misala mpi bangonga',
      subtitle: 'Makita ma nzo ya Nzambi ya mvu na mvu.',
      empty: 'Ata kisalu kimo kimona ve.',
      days: {
        MON: 'Kia ntete', TUE: 'Kia zole', WED: 'Kia tatu', THU: 'Kia ya', FRI: 'Kia tanu', SAT: 'Kia sambanu', SUN: 'Kia lumingu',
        MER: 'Kia tatu', JEU: 'Kia ya', VEN: 'Kia tanu', DIM: 'Kia lumingu'
      }
    },
    announcements: {
      title: 'Nsangu',
      subtitle: 'Nsangu ya mpa ya nzo ya Nzambi.',
      empty: 'Ata nsangu kimo kimona ve.'
    },
    departments: {
      title: 'Bibundu',
      subtitle: 'Mabundu ke twadisa kisalu kia nzo ya Nzambi.',
      empty: 'Ata kibundu kimo kisonama ve.'
    },
    gallery: {
      title: 'Bifwanisu',
      subtitle: 'Bantu mpi bisalu bia nzo ya Nzambi.',
      items: [
        { title: 'Kisalu kia nkunga', text: 'Kusakumuka na nkunga mpi na beto.' },
        { title: 'Kusadisa bantu', text: 'Kukabula madia kua bantu ya mpasi.' },
        { title: 'Kupema mu moyo', text: 'Mvula mosi ya sambu mpi ya kuyindula.' },
        { title: 'Nsono ya Biblia', text: 'Kulonga mambu ma ntela.' }
      ]
    },
    donations: {
      title: 'Makabu mpi makutu',
      subtitle: 'Makutu aku ke sadisa bisalu bia nzo ya Nzambi.',
      methodsTitle: 'Mpila za kukaba',
      note: 'Mu makabu ma mbongo, kwenda kua sekretere mu maboko ma nkunga.',
      empty: 'Mpila za kukaba zi ta monikana na ntama.'
    },
    contact: {
      title: 'Kusolusana',
      subtitle: 'Solusana na beto to kwiza kutala beto ku Calemba 2.',
      nom: 'Nkumbu aku',
      email: 'Email aku',
      message: 'Nsangu aku',
      send: 'Tinda nsangu',
      sending: 'Ke tinda…',
      address: 'Kisika',
      phone: 'Telefone',
      emailLabel: 'Email',
      success: 'Nsangu aku yantikisi kutumwa mbote. Tokusolula na nge na ntama.',
      error: 'Kuvanga mbi mu kutuma. Mekula mbala mosi.'
    },
    footer: {
      rights: 'Baluve yonso ya kukinga.',
      madeWith: 'Nzo ya Nzambi ya moyo, mu kisalu kia Calemba 2.'
    },
    admin: {
      loginTitle: 'Kizandu kia bakani',
      loginSubtitle: 'Kota na nkumbu mpi mfindu aku.',
      email: 'Email',
      password: 'Mfindu kia nkutu',
      login: 'Kota',
      loggingIn: 'Ke kota…',
      invalid: 'Mfindu kele mbote ve. Mekula mbala mosi.',
      backToSite: 'Vutuka ku site',
      dashboardTitle: 'Kizandu kia kiyangili',
      welcome: 'Mbote',
      stats: {
        members: 'Bantu yonso',
        activities: 'Misala ya mvula yayi',
        reports: 'Mikanda ke kingila',
        announcements: 'Nsangu ya kusoluka'
      },
      nextActivities: 'Misala ya ke kwiza',
      recentReports: 'Mikanda ya mpa',
      membersTitle: 'Bantu ba nzo ya Nzambi',
      reportsTitle: 'Mikanda',
      announcementsTitle: 'Nsangu',
      newLabel: 'Kubaka',
      editLabel: 'Kubongisa',
      deleteLabel: 'Kufwisa',
      saveLabel: 'Kubika',
      cancelLabel: 'Kuyeka',
      confirmDelete: 'Kufwisa mambu yayi?',
      saved: 'Mambu mabikididi.',
      deleted: 'Mambu mafwisidi.',
      loading: 'Ke vukisa…',
      empty: 'Mambu ve.',
      notConfigured: 'Supabase kizonama ve.',
      error: 'Kuvanga mbi mu kuvukisa mambu.',
      logoutConfirm: 'Kubasika?',
      demoMode: 'Kizandu kia kumonisa — mambu ma lokal, ka me kwenda ku Supabase ve.',
      accessDenied: 'Fwana kota na nkumbu mpi mfindu.'
    }
  },

  // ------------------------------------------------------------
  // Lingala (langue optionnelle — à valider par la communauté)
  // ------------------------------------------------------------
  ln: {
    meta: {
      description:
        'Templo Árvore da Vida — Ndako ya Nzambi Kimbanguiste, Calemba 2, pene na PEP, Kilamba Kiaxi, Luanda, Angola.'
    },
    brand: {
      name: 'Templo',
      highlight: 'Árvore',
      suffix: 'da Vida',
      tagline: 'Ndako ya Nzambi · Calemba 2, Luanda',
      sigle: 'T.A.V. — 4ª Geração'
    },
    nav: {
      home: 'Ebandeli',
      about: 'Na biso',
      activities: 'Makita',
      announcements: 'Nsango',
      departments: 'Misala',
      gallery: 'Bilili',
      donations: 'Makabo',
      contact: 'Kobenga biso',
      dashboard: 'Etanda ya bokambi',
      members: 'Bato ya ndako ya Nzambi',
      reports: 'Mikanda',
      settings: 'Bibongiseli',
      logout: 'Kobima',
      admin: 'Esika ya bakambi',
      memberArea: 'Esika ya bato'
    },
    langNames: { pt: 'Português', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' },
    picker: {
      title: 'Pona monoko na yo',
      subtitle: 'Site ezali na portugais. Pona monoko oyo olingi.',
      confirm: 'Kokoba na portugais',
      change: 'Babola monoko'
    },
    hero: {
      badge: 'Ndako ya Nzambi Kimbanguiste — Angola',
      title: 'Esika ya bondimi, ya kokabola mpe ya kokola na molimo',
      subtitle:
        'Boyei malamu na Templo Árvore da Vida, na Calemba 2, pene na PEP — ndako ya Nzambi ya bato ya bomoyi, oyo ezali kokenda na bokambi ya Papa Simão Kimbangu Kiangani.',
      ctaPrimary: 'Yeba ndako ya Nzambi',
      ctaSecondary: 'Tala makita',
      locationLabel: 'Esika biso tozali',
      verse: 'Apocalipse 22:14'
    },
    about: {
      title: 'Na biso',
      lead:
        'Templo Árvore da Vida ezali ndako ya Nzambi Kimbanguiste na Angola, esangani na Calemba 2, pene na PEP, na Kilamba Kiaxi, Luanda.',
      historyTitle: 'Lisolo na biso',
      history:
        'Ndako ya Nzambi Kimbanguiste ebotamaki na mosala ya profeta Simão Kimbangu, na Nkamba, mpe ezali na Angola bambula mingi. Templo Árvore da Vida ezali ndako ya Nzambi moko ya bato oyo bazali kozinga bondimi na Luanda, na boyokani ya Ndako ya Nzambi mpe na bokambi ya molimo ya Papa Simão Kimbangu Kiangani.',
      valuesTitle: 'Mikano na biso',
      values: [
        { title: 'Bolingo — Bolingo', text: 'Koyamba bato nyonso na bolingo mpe na boboto ya Evanzelo.' },
        { title: 'Mibeko — Mibeko', text: 'Kotambola elongo na bosepeli na mibeko ya Nzambi.' },
        { title: 'Misala — Misala', text: 'Kosunga bato ya ndako ya Nzambi na misala ya solo ya bondimi mpe lisungi.' }
      ],
      identityTitle: 'Nkombo na biso',
      identity: [
        { label: 'Nkombo', value: 'Templo Árvore da Vida — 4ª Geração (T.A.V.)' },
        { label: 'Bondimi', value: 'Ndako ya Nzambi Kimbanguiste' },
        { label: 'Bokambi ya molimo', value: 'Papa Simão Kimbangu Kiangani' },
        { label: 'Esika', value: 'Calemba 2, pene na PEP — Kilamba Kiaxi, Luanda' },
        { label: 'Mboka', value: 'Angola' },
        { label: 'Lema', value: 'Bolingo · Mibéko · Misala' }
      ]
    },
    activities: {
      title: 'Makita mpe bangonga',
      subtitle: 'Makita ya ndako ya Nzambi ya mokolo na mokolo.',
      empty: 'Mosala moko ezali te.',
      days: {
        MON: 'Mokolo ya yambo', TUE: 'Mokolo ya mibale', WED: 'Mokolo ya misato', THU: 'Mokolo ya minei', FRI: 'Mokolo ya mitano', SAT: 'Mokolo ya motoba', SUN: 'Eyenga',
        MER: 'Mokolo ya misato', JEU: 'Mokolo ya minei', VEN: 'Mokolo ya mitano', DIM: 'Eyenga'
      }
    },
    announcements: {
      title: 'Nsango',
      subtitle: 'Nsango ya sika ya ndako ya Nzambi.',
      empty: 'Nsango moko ezali te.'
    },
    departments: {
      title: 'Misala',
      subtitle: 'Misala oyo ezali kotambwisa bomoyi ya ndako ya Nzambi.',
      empty: 'Mosala moko ekomami te.'
    },
    gallery: {
      title: 'Bilili',
      subtitle: 'Bato mpe misala ya ndako ya Nzambi.',
      items: [
        { title: 'Losambo ya banzembo', text: 'Losambo na banzembo mpe na orchestre.' },
        { title: 'Lisungi ya bato', text: 'Kokabola bilei na bato ya mposa.' },
        { title: 'Kopema na molimo', text: 'Week-end ya losambo mpe koyekola.' },
        { title: 'Likita ya Biblia', text: 'Koteyisa makambo ya ntoki.' }
      ]
    },
    donations: {
      title: 'Makabo mpe matabisi',
      subtitle: 'Likabo na yo ezali kosunga misala ya ndako ya Nzambi.',
      methodsTitle: 'Nzela ya kokaba',
      note: 'Mpo na makabo ya mboundu, kende epai ya sekretari na mikolo ya losambo.',
      empty: 'Nzela ya kokaba ekomami na nsima.'
    },
    contact: {
      title: 'Kobenga biso',
      subtitle: 'Solola na biso to yaka kotala biso na Calemba 2.',
      nom: 'Nkombo na yo',
      email: 'Email na yo',
      message: 'Nsango na yo',
      send: 'Tinda nsango',
      sending: 'Ezali kotinda…',
      address: 'Esika',
      phone: 'Telefone',
      emailLabel: 'Email',
      success: 'Nsango na yo etindami malamu. Tokozongisa yo nsima ya moke.',
      error: 'Ezali na likambo na kotinda. Meká lisusu.'
    },
    footer: {
      rights: 'Makoki nyonso ebatelami.',
      madeWith: 'Ndako ya Nzambi ya bomoyi, na mosala ya Calemba 2.'
    },
    admin: {
      loginTitle: 'Esika ya bakambi',
      loginSubtitle: 'Kota na email mpe motindo ya nkuku na yo.',
      email: 'Email',
      password: 'Motindo ya nkuku',
      login: 'Kota',
      loggingIn: 'Ezali kokota…',
      invalid: 'Makambo ya kokota ezali malamu te. Meká lisusu.',
      backToSite: 'Zonga na site',
      dashboardTitle: 'Etanda ya bokambi',
      welcome: 'Boyei malamu',
      stats: {
        members: 'Bato nyonso',
        activities: 'Misala ya mobu oyo',
        reports: 'Mikanda ezali kozela',
        announcements: 'Nsango ya polele'
      },
      nextActivities: 'Misala oyo ekoya',
      recentReports: 'Mikanda ya sika',
      membersTitle: 'Bato ya ndako ya Nzambi',
      reportsTitle: 'Mikanda',
      announcementsTitle: 'Nsango',
      newLabel: 'Kobakisa',
      editLabel: 'Kobongisa',
      deleteLabel: 'Kolimwisa',
      saveLabel: 'Kobomba',
      cancelLabel: 'Kotika',
      confirmDelete: 'Kolimwisa eloko oyo?',
      saved: 'Ekomami.',
      deleted: 'Elimwisami.',
      loading: 'Ezali kozwa…',
      empty: 'Eloko te.',
      notConfigured: 'Supabase ezali te.',
      error: 'Likambo na kozwa mikapo.',
      logoutConfirm: 'Kobima?',
      demoMode: 'Etanda ya demos — mikapo ya lokal, ezali kokende na Supabase te.',
      accessDenied: 'Esengeli kokota liboso.'
    }
  }
};

const SUPPORTED_LANGS = Object.keys(translations);
let currentLang = 'pt';

function getSavedLang() {
  try {
    var saved = localStorage.getItem('preferredLanguage');
    return saved && translations[saved] ? saved : null;
  } catch (e) {
    return null;
  }
}

/**
 * Détermine la langue de départ :
 *   1. paramètre d'URL `?lang=fr` (lien partageable) ;
 *   2. préférence enregistrée par le visiteur (localStorage) ;
 *   3. portugais par défaut — le visiteur doit CHOISIR activement une autre langue.
 * Les langues autorisées sont configurées dans config.js (church.languages).
 */
function resolveInitialLang(search, saved, allowed, defaultLang) {
  var supported = Array.isArray(allowed) && allowed.length
    ? allowed.filter(function (l) { return !!translations[l]; })
    : SUPPORTED_LANGS.slice();
  var fallback = supported.indexOf(defaultLang) !== -1 ? defaultLang : (supported[0] || 'pt');

  var fromUrl = null;
  if (search) {
    try {
      var query = String(search).replace(/^\?/, '').split('&');
      for (var i = 0; i < query.length; i++) {
        var pair = query[i].split('=');
        if (decodeURIComponent(pair[0] || '') === 'lang' && pair[1]) {
          fromUrl = decodeURIComponent(pair[1]).toLowerCase();
          break;
        }
      }
    } catch (e) { fromUrl = null; }
  }
  if (fromUrl && supported.indexOf(fromUrl) !== -1) return fromUrl;
  if (saved && supported.indexOf(saved) !== -1) return saved;
  return fallback;
}

function setLanguage(lang, options) {
  if (!translations[lang]) return;
  currentLang = lang;
  try {
    localStorage.setItem('preferredLanguage', lang);
  } catch (e) { /* stockage indisponible */ }
  if (typeof window !== 'undefined') {
    if (typeof window.onLanguageChange === 'function') {
      window.onLanguageChange(lang);
    } else if ((!options || options.silent !== true) && typeof window.refreshContent === 'function') {
      window.refreshContent();
    }
  }
}

function t(key) {
  var parts = String(key).split('.');
  var chain = [translations[currentLang], translations.pt];
  for (var c = 0; c < chain.length; c++) {
    var node = chain[c];
    for (var i = 0; i < parts.length; i++) {
      if (node && node[parts[i]] !== undefined) node = node[parts[i]];
      else { node = undefined; break; }
    }
    if (node !== undefined) return node;
  }
  return key;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { translations, SUPPORTED_LANGS, t, setLanguage, getSavedLang, resolveInitialLang };
}
