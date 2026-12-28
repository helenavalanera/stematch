-- Banco do STEMatch. Cole este arquivo inteiro no SQL Editor do Supabase e execute uma vez.
--
-- Regras de privacidade, garantidas aqui no banco e não só na tela:
--   1. Sem login, ninguém lê nada. Só dá para enviar a sugestão de uma mulher para a lista.
--   2. Cada pessoa edita apenas o próprio perfil.
--   3. Só vê outras pessoas quem também escolheu aparecer, e só dos mesmos círculos.
--   4. O LinkedIn de alguém só aparece quando as duas pediram para conversar.
--   5. Quem denuncia e quem foi denunciada deixam de se ver.
--   6. Excluir a conta apaga o perfil, o contato, os convites e as denúncias ligadas a ela.

create table public.profiles (
  id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 60),
  city text not null default '' check (char_length(city) <= 60),
  bio text not null default '' check (char_length(bio) <= 200),
  circles text[] not null
    check (cardinality(circles) between 1 and 4
      and circles <@ array['ada', 'bertha', 'enedina', 'katherine']),
  interests text[] not null default '{}' check (cardinality(interests) <= 8),
  moment text not null check (moment in ('first', 'switch', 'return', 'growing')),
  feeling text check (feeling in ('restart', 'enough', 'alone', 'excited')),
  goals text[] not null default '{}'
    check (cardinality(goals) <= 5
      and goals <@ array['job', 'freelance', 'scholarship', 'abroad', 'course']),
  is_visible boolean not null default false,
  -- Só a administração muda este campo, pelo painel do Supabase.
  is_suspended boolean not null default false,
  created_at timestamptz not null default now()
);

-- Separado do perfil porque tem uma regra de leitura mais rígida.
create table public.contacts (
  profile_id uuid primary key default auth.uid() references public.profiles (id) on delete cascade,
  linkedin_url text not null default ''
    check (linkedin_url ~ '^(https://(www\.|br\.)?linkedin\.com/in/[^/?#[:space:]]{3,100}/?)?$')
);

-- Cada linha é um "quero conversar". Quando as duas pessoas têm uma linha, estão conectadas.
create table public.connections (
  from_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  to_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (from_id, to_id),
  check (from_id <> to_id)
);

create index connections_to_id_idx on public.connections (to_id);

create table public.reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  reported_id uuid not null references public.profiles (id) on delete cascade,
  reason text not null check (char_length(btrim(reason)) between 5 and 500),
  created_at timestamptz not null default now(),
  unique (reporter_id, reported_id),
  check (reporter_id <> reported_id)
);

create index reports_reported_id_idx on public.reports (reported_id);

-- Sugestões de figuras públicas para a página de mulheres. Quem administra lê pelo painel do Supabase.
create table public.suggestions (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 3 and 80),
  link text not null check (char_length(link) <= 300 and link ~ '^https?://[^[:space:]]+$'),
  reason text not null check (char_length(btrim(reason)) between 10 and 500),
  created_at timestamptz not null default now()
);

-- Funções internas ficam fora do schema exposto pela API.
create schema private;

create function private.can_see(other_id uuid, other_circles text[])
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles me
    where me.id = (select auth.uid())
      and me.is_visible
      and not me.is_suspended
      and me.circles && other_circles
  )
  and not exists (
    select 1 from public.reports r
    where (r.reporter_id = (select auth.uid()) and r.reported_id = other_id)
       or (r.reported_id = (select auth.uid()) and r.reporter_id = other_id)
  );
$$;

revoke all on function private.can_see(uuid, text[]) from public;
grant usage on schema private to authenticated;
grant execute on function private.can_see(uuid, text[]) to authenticated;

alter table public.profiles enable row level security;
alter table public.contacts enable row level security;
alter table public.connections enable row level security;
alter table public.reports enable row level security;
alter table public.suggestions enable row level security;

create policy "ler o próprio perfil" on public.profiles
  for select to authenticated using (id = (select auth.uid()));

create policy "ler perfis visíveis do mesmo círculo" on public.profiles
  for select to authenticated
  using (is_visible and not is_suspended and private.can_see(id, circles));

create policy "criar o próprio perfil" on public.profiles
  for insert to authenticated with check (id = (select auth.uid()));

create policy "editar o próprio perfil" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "ler e gravar o próprio contato" on public.contacts
  for all to authenticated
  using (profile_id = (select auth.uid())) with check (profile_id = (select auth.uid()));

-- A consulta a profiles também passa pelas regras acima: quem se ocultou ou foi denunciada some daqui.
create policy "ler o contato quando as duas aceitaram" on public.contacts
  for select to authenticated
  using (
    exists (select 1 from public.profiles p where p.id = profile_id)
    and exists (select 1 from public.connections c where c.from_id = (select auth.uid()) and c.to_id = profile_id)
    and exists (select 1 from public.connections c where c.to_id = (select auth.uid()) and c.from_id = profile_id)
  );

create policy "ler os próprios convites" on public.connections
  for select to authenticated using ((select auth.uid()) in (from_id, to_id));

create policy "convidar uma pessoa visível" on public.connections
  for insert to authenticated
  with check (
    from_id = (select auth.uid())
    and exists (select 1 from public.profiles p where p.id = to_id)
  );

create policy "desfazer o próprio convite" on public.connections
  for delete to authenticated using (from_id = (select auth.uid()));

-- Só dá para denunciar quem se consegue ver.
create policy "denunciar uma pessoa visível" on public.reports
  for insert to authenticated
  with check (
    reporter_id = (select auth.uid())
    and exists (select 1 from public.profiles p where p.id = reported_id)
  );

create policy "sugerir uma mulher, com ou sem login" on public.suggestions
  for insert to anon, authenticated with check (true);

-- O Supabase libera tudo por padrão; aqui liberamos só o necessário.
revoke all on public.profiles, public.contacts, public.connections, public.reports, public.suggestions from anon, authenticated;
grant select (id, name, city, bio, circles, interests, moment, feeling, goals, is_visible)
  on public.profiles to authenticated;
grant insert (id, name, city, bio, circles, interests, moment, feeling, goals, is_visible)
  on public.profiles to authenticated;
grant update (id, name, city, bio, circles, interests, moment, feeling, goals, is_visible)
  on public.profiles to authenticated;
grant select, insert, update on public.contacts to authenticated;
grant select, insert (to_id), delete on public.connections to authenticated;
grant insert (reported_id, reason) on public.reports to authenticated;
grant insert (name, link, reason) on public.suggestions to anon, authenticated;

create function public.delete_my_account()
returns void
language sql security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
