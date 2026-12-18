-- 001_init.sql — schéma initial du Templo Árvore da Vida + sécurité (RLS)
-- À exécuter dans Supabase (SQL Editor) ou via `supabase db push`.

create extension if not exists "pgcrypto";

-- ============================================================
-- TABLES
-- ============================================================

create table if not exists public.departements (
  id uuid primary key default gen_random_uuid(),
  nom text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.membres (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  departement text,
  email text,
  telephone text,
  actif boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.activites (
  id uuid primary key default gen_random_uuid(),
  jour text not null,          -- MON..SUN (MER/JEU/VEN/DIM acceptés pour compatibilité)
  heure text not null,
  titre text not null,
  lieu text,
  created_at timestamptz not null default now()
);

create table if not exists public.rapports (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  departement text,
  fichier_url text,
  statut text not null default 'en_attente'
    check (statut in ('en_attente', 'valide', 'archive')),
  created_at timestamptz not null default now()
);

create table if not exists public.annonces (
  id uuid primary key default gen_random_uuid(),
  titre text not null,
  contenu text,
  publie boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- Lecture publique : uniquement le contenu destiné à la vitrine.
-- Les membres et rapports sont réservés aux utilisateurs connectés.
-- ============================================================

alter table public.departements enable row level security;
alter table public.membres enable row level security;
alter table public.activites enable row level security;
alter table public.rapports enable row level security;
alter table public.annonces enable row level security;

-- Rejouable : on supprime d'abord les politiques existantes homonymes
drop policy if exists "lecture_publique_departements" on public.departements;
drop policy if exists "lecture_publique_activites" on public.activites;
drop policy if exists "lecture_publique_annonces" on public.annonces;
drop policy if exists "lecture_admin_membres" on public.membres;
drop policy if exists "lecture_admin_rapports" on public.rapports;
drop policy if exists "ecriture_admin_departements" on public.departements;
drop policy if exists "ecriture_admin_activites" on public.activites;
drop policy if exists "ecriture_admin_annonces" on public.annonces;
drop policy if exists "ecriture_admin_membres" on public.membres;
drop policy if exists "ecriture_admin_rapports" on public.rapports;

-- Lecture publique
create policy "lecture_publique_departements" on public.departements
  for select to anon, authenticated using (true);

create policy "lecture_publique_activites" on public.activites
  for select to anon, authenticated using (true);

create policy "lecture_publique_annonces" on public.annonces
  for select to anon, authenticated using (publie = true);

-- Lecture réservée aux administrateurs connectés
create policy "lecture_admin_membres" on public.membres
  for select to authenticated using (true);

create policy "lecture_admin_rapports" on public.rapports
  for select to authenticated using (true);

-- Écriture : administrateurs connectés uniquement
create policy "ecriture_admin_departements" on public.departements
  for all to authenticated using (true) with check (true);

create policy "ecriture_admin_activites" on public.activites
  for all to authenticated using (true) with check (true);

create policy "ecriture_admin_annonces" on public.annonces
  for all to authenticated using (true) with check (true);

create policy "ecriture_admin_membres" on public.membres
  for all to authenticated using (true) with check (true);

create policy "ecriture_admin_rapports" on public.rapports
  for all to authenticated using (true) with check (true);

-- Note : la lecture publique des annonces est filtrée sur `publie = true`.
-- Un administrateur voit aussi les annonces non publiées via la règle
-- ci-dessous (les politiques sont combinées en OR).
drop policy if exists "lecture_admin_annonces" on public.annonces;
create policy "lecture_admin_annonces" on public.annonces
  for select to authenticated using (true);

-- ============================================================
-- INDEX
-- ============================================================
create index if not exists idx_membres_departement on public.membres (departement);
create index if not exists idx_annonces_created_at on public.annonces (created_at desc);
create index if not exists idx_rapports_statut on public.rapports (statut);

-- ============================================================
-- DONNÉES DE DÉPART (facultatif, peut être supprimé)
-- ============================================================
insert into public.departements (nom) values
  ('PAGAS'), ('Chorale'), ('Finances'), ('Conseil des sages'),
  ('Jeunesse'), ('Action Sociale'), ('Intercession')
on conflict (nom) do nothing;

insert into public.activites (jour, heure, titre) values
  ('WED', '09:00 – 13:00', 'Encontro das Mamães'),
  ('THU', '09:00 – 16:00', 'Consulta Profética'),
  ('FRI', '16:00 – 18:00', 'Culto de Oração e Libertação'),
  ('SUN', '16:00 – 18:00', 'Culto de Louvor e Adoração')
on conflict do nothing;

insert into public.annonces (titre) values
  ('Reunião dos sábios — 15 de maio'),
  ('Coleta especial para os órfãos'),
  ('Retiro espiritual de 20 a 22 de junho')
on conflict do nothing;
