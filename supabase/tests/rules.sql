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
insert into profiles (name, circles, moment, is_visible) values ('Ana', '{ada,bertha}', 'first', true);
select set_config('request.uid', :bia, false) \g /dev/null
insert into profiles (name, circles, moment, is_visible) values ('Bia', '{ada}', 'first', true);
select set_config('request.uid', :clara, false) \g /dev/null
insert into profiles (name, circles, moment, is_visible) values ('Clara', '{enedina}', 'first', true);
select set_config('request.uid', :dani, false) \g /dev/null
insert into profiles (name, circles, moment) values ('Dani', '{ada}', 'switch');

select check_that('quem não aparece vê só o próprio perfil', (select array_agg(name) = '{Dani}' from profiles));
select set_config('request.uid', :ana, false) \g /dev/null
select check_that('vê só pessoas visíveis do mesmo círculo', (select array_agg(name order by name) = '{Ana,Bia}' from profiles));
update profiles set name = 'Invadido' where id = :bia;
select check_that('não edita o perfil de outra pessoa', (select name = 'Bia' from profiles where id = :bia));
select check_that('não cria perfil em nome de outra pessoa', is_refused($$insert into profiles (id, name, circles, moment) values (gen_random_uuid(), 'X1', '{ada}', 'first')$$));
select check_that('não altera a própria suspensão', is_refused($$update profiles set is_suspended = false$$));
select check_that('não apaga perfis direto', is_refused($$delete from profiles$$));
select check_that('não lê denúncias', is_refused($$select * from reports$$));
select check_that('recusa link que não é do LinkedIn', is_refused($$insert into contacts (linkedin_url) values ('javascript:alert(1)')$$));
select check_that('recusa domínio parecido', is_refused($$insert into contacts (linkedin_url) values ('https://linkedin.com.golpe.com/in/ana')$$));
insert into contacts (linkedin_url) values ('https://www.linkedin.com/in/ana-silva/');
select check_that('aceita link do LinkedIn', (select linkedin_url <> '' from contacts where profile_id = :ana));
select check_that('recusa círculo inexistente', is_refused($$update profiles set circles = '{xyz}' where name = 'Ana'$$));
select check_that('recusa momento inexistente', is_refused($$update profiles set moment = 'xyz' where name = 'Ana'$$));
select check_that('recusa objetivo inexistente', is_refused($$update profiles set goals = '{xyz}' where name = 'Ana'$$));
select check_that('recusa sentimento inexistente', is_refused($$update profiles set feeling = 'xyz' where name = 'Ana'$$));
select check_that('não convida quem não vê', is_refused($$insert into connections (to_id) values ('00000000-0000-0000-0000-000000000003')$$));
select check_that('não convida em nome de outra pessoa', is_refused($$insert into connections (from_id, to_id) values ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001')$$));

select set_config('request.uid', :bia, false) \g /dev/null
insert into contacts (linkedin_url) values ('https://www.linkedin.com/in/bia-lima/');
select check_that('sem convite, não vê o contato', (select array_agg(profile_id) = array[:bia]::uuid[] from contacts));
select set_config('request.uid', :ana, false) \g /dev/null
insert into connections (to_id) values (:bia);
select check_that('só um lado quer: o contato continua oculto', (select array_agg(profile_id) = array[:ana]::uuid[] from contacts));
select set_config('request.uid', :dani, false) \g /dev/null
select check_that('outra pessoa não vê o convite', not exists (select 1 from connections));
select set_config('request.uid', :bia, false) \g /dev/null
select check_that('quem recebeu vê o convite', (select count(*) = 1 from connections));
delete from connections;
select check_that('não apaga o convite de outra pessoa', (select count(*) = 1 from connections));
insert into connections (to_id) values (:ana);
select check_that('as duas querem: vê o contato', (select count(*) = 2 from contacts));
update contacts set linkedin_url = '' where profile_id = :ana;
select check_that('não altera o contato de outra pessoa', (select linkedin_url <> '' from contacts where profile_id = :ana));
select set_config('request.uid', :ana, false) \g /dev/null
select check_that('a outra também vê', (select count(*) = 2 from contacts));

select check_that('não denuncia quem não vê', is_refused($$insert into reports (reported_id, reason) values ('00000000-0000-0000-0000-000000000003', 'motivo')$$));

insert into reports (reported_id, reason) values (:bia, 'mensagem ofensiva');
select check_that('denunciada some para quem denunciou', (select array_agg(name) = '{Ana}' from profiles));
select check_that('denunciada também perde o contato', (select count(*) = 1 from contacts));
select set_config('request.uid', :bia, false) \g /dev/null
select check_that('quem denunciou some para a denunciada', (select array_agg(name) = '{Bia}' from profiles));

select set_config('request.uid', :bia, false) \g /dev/null
select delete_my_account() \g /dev/null
reset role;
select check_that('excluir a conta apaga só o próprio perfil, contato, convites e denúncias',
  (select array_agg(name order by name) = '{Ana,Clara,Dani}' from profiles) and not exists (select 1 from connections)
  and (select count(*) = 1 from contacts) and not exists (select 1 from reports));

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
select check_that('sem login não lê contatos', is_refused($$select * from contacts$$));
select check_that('sem login não exclui contas', is_refused($$select delete_my_account()$$));
insert into suggestions (name, link, reason) values ('Maria Exemplo', 'https://example.com', 'Pesquisa sobre rios da região.');
select check_that('sem login não lê sugestões', is_refused($$select * from suggestions$$));
select check_that('sugestão precisa de link', is_refused($$insert into suggestions (name, link, reason) values ('Maria', 'javascript:alert(1)', 'Pesquisa sobre rios.')$$));

set role authenticated;
select check_that('com login também não lê sugestões', is_refused($$select * from suggestions$$));
