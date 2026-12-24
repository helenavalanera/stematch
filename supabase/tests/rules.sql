\set ana   '''00000000-0000-0000-0000-000000000001'''
\set bia   '''00000000-0000-0000-0000-000000000002'''
\set clara '''00000000-0000-0000-0000-000000000003'''
\set dani  '''00000000-0000-0000-0000-000000000004'''

create function public.check_that(label text, passed boolean) returns text language plpgsql as $$
begin
  if passed is not true then raise exception 'FALHOU: %', label; end if;
  return 'ok: ' || label;
end $$;

-- Executa um comando que deve ser recusado.
create function public.is_refused(command text) returns boolean language plpgsql as $$
begin
  execute command;
  return false;
exception when insufficient_privilege or check_violation then return true;
end $$;

insert into auth.users values (:ana), (:bia), (:clara), (:dani);

set role authenticated;
select set_config('request.uid', :ana, false) \g /dev/null
insert into profiles (name, circles, is_visible) values ('Ana', '{ada,bertha}', true);
select set_config('request.uid', :bia, false) \g /dev/null
insert into profiles (name, circles, is_visible) values ('Bia', '{ada}', true);
select set_config('request.uid', :clara, false) \g /dev/null
insert into profiles (name, circles, is_visible) values ('Clara', '{enedina}', true);
select set_config('request.uid', :dani, false) \g /dev/null
insert into profiles (name, circles) values ('Dani', '{ada}');

select check_that('quem não aparece vê só o próprio perfil', (select array_agg(name) = '{Dani}' from profiles));
select set_config('request.uid', :ana, false) \g /dev/null
select check_that('vê só pessoas visíveis do mesmo círculo', (select array_agg(name order by name) = '{Ana,Bia}' from profiles));
update profiles set name = 'Invadido' where id = :bia;
select check_that('não edita o perfil de outra pessoa', (select name = 'Bia' from profiles where id = :bia));
select check_that('não cria perfil em nome de outra pessoa', is_refused($$insert into profiles (id, name, circles) values (gen_random_uuid(), 'X1', '{ada}')$$));
select check_that('não altera a própria suspensão', is_refused($$update profiles set is_suspended = false$$));
select check_that('não apaga perfis direto', is_refused($$delete from profiles$$));
select check_that('não lê denúncias', is_refused($$select * from reports$$));
select check_that('recusa link que não é do LinkedIn', is_refused($$update profiles set linkedin_url = 'javascript:alert(1)' where name = 'Ana'$$));
select check_that('recusa domínio parecido', is_refused($$update profiles set linkedin_url = 'https://linkedin.com.golpe.com/in/ana' where name = 'Ana'$$));
update profiles set linkedin_url = 'https://www.linkedin.com/in/ana-silva/' where id = :ana;
select check_that('aceita link do LinkedIn', (select linkedin_url <> '' from profiles where id = :ana));
select check_that('recusa círculo inexistente', is_refused($$update profiles set circles = '{xyz}' where name = 'Ana'$$));
select check_that('não denuncia quem não vê', is_refused($$insert into reports (reported_id, reason) values ('00000000-0000-0000-0000-000000000003', 'motivo')$$));

insert into reports (reported_id, reason) values (:bia, 'mensagem ofensiva');
select check_that('denunciada some para quem denunciou', (select array_agg(name) = '{Ana}' from profiles));
select set_config('request.uid', :bia, false) \g /dev/null
select check_that('quem denunciou some para a denunciada', (select array_agg(name) = '{Bia}' from profiles));

select set_config('request.uid', :bia, false) \g /dev/null
select delete_my_account() \g /dev/null
reset role;
select check_that('excluir a conta apaga só o próprio perfil e as denúncias',
  (select array_agg(name order by name) = '{Ana,Clara,Dani}' from profiles) and not exists (select 1 from reports));

update profiles set is_suspended = true where id = :clara;
update profiles set circles = '{enedina}' where id = :ana;
set role authenticated;
select set_config('request.uid', :ana, false) \g /dev/null
select check_that('perfil suspenso não aparece', (select array_agg(name) = '{Ana}' from profiles));
select set_config('request.uid', :clara, false) \g /dev/null
select check_that('perfil suspenso não vê outras pessoas', (select array_agg(name) = '{Clara}' from profiles));

set role anon;
select set_config('request.uid', '', false) \g /dev/null
select check_that('sem login não lê perfis', is_refused($$select * from profiles$$));
select check_that('sem login não exclui contas', is_refused($$select delete_my_account()$$));
