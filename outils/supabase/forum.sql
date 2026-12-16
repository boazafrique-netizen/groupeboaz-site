-- BOAZ Académie : espace de questions & entraide
-- À coller dans Supabase > SQL Editor > Run (une seule fois).

create table if not exists public.moderateurs (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.moderateurs enable row level security;
drop policy if exists "moderateur_lit_sa_ligne" on public.moderateurs;
create policy "moderateur_lit_sa_ligne" on public.moderateurs
  for select to authenticated using (user_id = auth.uid());

create or replace function public.est_moderateur() returns boolean
language sql security definer set search_path = public stable as
$$ select exists(select 1 from public.moderateurs where user_id = auth.uid()) $$;
revoke all on function public.est_moderateur() from public, anon;
grant execute on function public.est_moderateur() to authenticated;

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  fiche text not null check (fiche ~ '^(general|[0-9]{2})$'),
  parent_id uuid references public.questions(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author text not null default 'Élève',
  body text not null check (char_length(body) between 3 and 800),
  staff boolean not null default false,
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists questions_fiche_idx on public.questions (fiche, created_at);
alter table public.questions enable row level security;

create or replace function public.questions_avant_ajout() returns trigger
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  new.user_id := auth.uid();
  new.staff := public.est_moderateur();
  new.hidden := false;
  new.author := left(coalesce(nullif(trim(auth.jwt()->'user_metadata'->>'prenoms'), ''), 'Élève'), 40);
  new.body := trim(new.body);
  if not new.staff then
    select count(*) into n from public.questions
      where user_id = new.user_id and created_at > now() - interval '1 hour';
    if n >= 10 then raise exception 'trop_de_messages'; end if;
  end if;
  if new.parent_id is not null then
    if not exists (select 1 from public.questions p
        where p.id = new.parent_id and p.parent_id is null and p.fiche = new.fiche) then
      raise exception 'parent_invalide';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists questions_avant_ajout on public.questions;
create trigger questions_avant_ajout before insert on public.questions
  for each row execute function public.questions_avant_ajout();

drop policy if exists "questions_lire" on public.questions;
drop policy if exists "questions_ecrire" on public.questions;
drop policy if exists "questions_supprimer" on public.questions;
drop policy if exists "questions_moderer" on public.questions;
create policy "questions_lire" on public.questions for select to authenticated
  using (hidden = false or public.est_moderateur());
create policy "questions_ecrire" on public.questions for insert to authenticated
  with check (user_id = auth.uid());
create policy "questions_supprimer" on public.questions for delete to authenticated
  using (user_id = auth.uid() or public.est_moderateur());
create policy "questions_moderer" on public.questions for update to authenticated
  using (public.est_moderateur()) with check (public.est_moderateur());

create table if not exists public.signalements (
  question_id uuid not null references public.questions(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (question_id, user_id)
);
alter table public.signalements enable row level security;
drop policy if exists "signalements_ecrire" on public.signalements;
drop policy if exists "signalements_lire_moderateur" on public.signalements;
create policy "signalements_ecrire" on public.signalements for insert to authenticated
  with check (user_id = auth.uid());
create policy "signalements_lire_moderateur" on public.signalements for select to authenticated
  using (public.est_moderateur());

-- Un message signalé par 2 personnes est masqué (le modérateur peut le rétablir ou le supprimer).
create or replace function public.signalement_apres_ajout() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.signalements where question_id = new.question_id) = 2 then
    update public.questions set hidden = true where id = new.question_id and staff = false;
  end if;
  return new;
end $$;
drop trigger if exists signalement_apres_ajout on public.signalements;
create trigger signalement_apres_ajout after insert on public.signalements
  for each row execute function public.signalement_apres_ajout();

revoke all on public.questions, public.signalements, public.moderateurs from anon;
grant select, insert, update, delete on public.questions to authenticated;
grant insert on public.signalements to authenticated;
grant select on public.signalements to authenticated;
grant select on public.moderateurs to authenticated;
