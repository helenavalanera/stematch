-- Imita o mínimo do Supabase: papéis, auth.users, auth.uid() e permissões padrão.
set client_min_messages = warning;
create role anon;
create role authenticated;
create schema auth;
grant usage on schema auth to anon, authenticated;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable
  as $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant execute on functions to anon, authenticated;
