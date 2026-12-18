# Audit & refonte — Templo Árvore da Vida

**Date :** 18/12/2026 · **Branche :** `arena/f25b8cae-templo-rvore-da-vida`

## 1. Vision du projet

Site officiel de la communauté **Templo Árvore da Vida — 4ª Geração (T.A.V.)**,
Igreja Kimbanguista, située à **Calemba 2, junto à PEP, Kilamba Kiaxi, Luanda (Angola)**,
sous la direction spirituelle du **Papa Simão Kimbangu Kiangani**. Verset : Apocalipse 22:14.
Contacts officiels : 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149 · temploarvordavida@gmail.com.
Lema : **Bolingo · Mibéko · Misala** (amour, commandements, œuvres).

Quatre axes :

1. **Vitrine publique multilingue** — identité, histoire, valeurs, horaires des cultes,
   annonces, départements, galerie, dons, contact. **Portugais par défaut** ; français,
   kikongo et lingala en option.
2. **Espace d'administration protégé (CRUD complet)** — membres, activités, rapports,
   annonces et statistiques via Supabase, avec authentification Supabase Auth.
3. **Dons et offrandes** — moyens de contribuer configurables (`config.js`).
4. **Médias** — galerie évolutive, prête pour Supabase Storage.

## 2. Corrections apportées lors de la refonte

### Identité et contenus
- Nom corrigé : **« Templo Árvore da Vida »** (et non « Templo-rvore-da-vida- »).
- Adresse réelle : **Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola**.
- Suppression des mentions erronées (« Angola, Bolingo » : slogan kimbanguiste *Bolingo, Mibéko, Misala* — amour, commandements, œuvres — et non un lieu ; ajout du slogan dans les valeurs).
- Nom du leader : **Papa Simão Kimbangu Kiangani** (orthographe du cartaz officiel).
- Nom et sigle officiels : **Templo Árvore da Vida — 4ª Geração (T.A.V.)**.
- Slogan kimbanguiste **Bolingo · Mibéko · Misala** intégré aux valeurs (jamais comme lieu).
- Langues : **PT par défaut + FR / Kikongo / Lingala** en option, avec bandeau de choix à la
  première visite (choix mémorisé, lien `?lang=xx`, portugais confirmé par défaut).
- Section **Dons** ajoutée, moyens de paiement à renseigner manuellement plus tard.
- **Logo officiel** (Apocalipse 22:14), **cartaz officiel** (programme + contacts) et
  coordonnées réelles intégrés.
- Programme des cultes officiel : mar. Noite da Intercessão (toute la nuit), mer. 9h–12h
  Dia das Mamã Muilu, jeu. 9h–15h Consulta Profética, ven. 16h–18h Culto de Combate
  Espiritual, sam. ensaios/reunião/preparativos, dim. 9h–14h Culto de Louvor e Adoração.
- Admin : **CRUD complet** (membres, activités, rapports, annonces) + magasin démo local persistant.
- Contenus réécrits en portugais naturel (langue du public) et traduits en français.
- SEO : `<title>`, meta description, Open Graph, `lang` dynamique, favicon SVG.
- Bandeaux et messages d'état bilingues.

### Architecture
- Ancien `index.html` = page de test Supabase publique → remplacé par la vraie vitrine.
- `login.html` → fusionné dans `admin.html` (vue connexion + tableau de bord).
- Anciens `scripts.js` / `translations.js` orphelins → remplacés par :
  `config.js`, `i18n.js`, `utils.js`, `data.js` (repli), `supabase-client.js`,
  `site.js`, `admin.js`.
- `style.css` : refonte complète (palette vert/or/ivoire, Fraunces + Inter, responsive,
  accessibilité, reduced-motion) ; `login.html` ne pointe plus vers `Style.css` (404).
- SDK Supabase **embarqué** (`assets/vendor/supabase-2.120.1.js`), version épinglée.

### Sécurité
- Mot de passe `admin123` en dur supprimé → **Supabase Auth** (email + mot de passe).
- Session vérifiée à l'entrée de l'admin (plus de simple `sessionStorage.isLoggedIn`).
- **Échappement HTML systématique** (`Utils.escapeHtml`) de toutes les données dynamiques.
- Migration SQL **`supabase/migrations/001_init.sql`** : schéma + **RLS** (membres et rapports
  réservés aux authentifiés, annonces filtrées sur `publie = true`).
- Honeypot anti-spam sur le contact, endpoint Formspree configurable.
- Mode démonstration local clairement signalé quand Supabase est absent.

### Qualité / DX
- `package.json` avec `npm run dev`, `npm test`, `npm run check`.
- 11 tests (`node --test`) : i18n, échappement, identité, adresse, liens locaux, ordre des
  scripts, absence de mot de passe en dur.
- `.gitignore`, `.env.example`, `README.md` complet (vision, stack, structure, config,
  schéma DB, déploiement).
- Galerie et illustrations 100 % CSS/SVG (aucune dépendance externe de police ou d'icônes).

## 3. Reste à faire

- Faire valider les traductions kikongo et lingala par la communauté.
- Renseigner les moyens de dons (IBAN, Multicaixa…) dans `config.js` → `donations.methods`.
- Le projet Supabase `templo-arvore-da-vida` est **en pause (INACTIVE)** : le restaurer
  depuis le tableau de bord Supabase (l'outil connecté reçoit un refus 403 sur ce projet),
  puis exécuter `001_init.sql` et créer un compte admin.
- Ajouter une vraie galerie photos (Supabase Storage).
- Ajouter des tests E2E (Playwright) et une CI GitHub Actions.
- Choisir une licence.
