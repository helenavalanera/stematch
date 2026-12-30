# STEMatch

**E se você já fizer parte?**

Projeto individual para o hackathon [Tech Sisters](https://www.instagram.com/tech.sisterss/), Tema 03: plataforma de incentivo à entrada de mulheres em STEM (ciência, tecnologia, engenharia e matemática).

## O problema

STEM parece um lugar distante, feito só de programadores, gênios da matemática e cientistas. Por isso, muitas mulheres nem chegam a considerar essas áreas.

## A solução

A página inicial segue a ordem das dúvidas de quem ainda não se vê na área: isso é para mim, que trabalho é esse, há vaga e quanto paga.

1. **Encontre o seu match:** 12 situações do cotidiano, três por área, e duas respostas: "Já fiz" ou "Não fiz". Se duas áreas empatam, ela escolhe entre elas.
2. **Resultado:** a afinidade com exatas, biológicas, computação e engenharia, seis mulheres da área (de uma lista de 200) e comunidades para participar.
3. **Carreiras do dia a dia:** do app que ela abriu ao raio-x que ela fez, cada cena leva a um cargo.
4. **Mercado e salários:** os cinco estados mais aquecidos, onde elas ganham mais e onde a diferença para eles é menor.
5. **Próximos passos:** vagas e bolsas, grupos e eventos, mulheres da área.

Cada resumo leva a uma página completa:

- `/carreiras/`: 14 cargos, com o que ela faz, como começar e quanto ganha.
- `/perspectivas/`: mapa do mercado, contratação por cargo, empresas com programas para mulheres e mapa de salários, com microdados do IBGE.
- `/vagas/`: vagas, freelas, bolsas, estudo fora e cursos, que somem depois do prazo.
- `/mapa/`: grupos e projetos por estado, o que é gratuito e on-line, e eventos do ano.
- `/mulheres/`: figuras públicas de STEM, com busca e formulário para sugerir outras.
- `/dicionario/`: 100 termos técnicos com exemplos do dia a dia.
- `/sobre/`: por que o projeto existe, as quatro histórias e como foi feito.

**Meu espaço** (`/perfil/`) é a área pessoal, com menu lateral e um assunto por vez: "Meu match", com o resultado do quiz e o feed, vagas escolhidas pela área e pelo momento, mercado, grupos e "Minhas GirlMatches". Funciona de dois jeitos:

- **Sem o Supabase:** ela monta o espaço sem conta, e tudo fica só no navegador.
- **Com o Supabase:** há conta, e ela encontra outras usuárias da mesma área, começando por quem vive o mesmo momento. O LinkedIn só aparece quando as duas querem conversar.

Não é teste vocacional: não há nota nem promessa de talento.

## Tecnologias

React, TypeScript, Vite, Tailwind CSS e Motion. Contas e perfis usam Supabase (autenticação e Postgres). O site é estático e fica na HostGator. Os números do mercado são calculados em Python (`dados/mercado.py`); veja [como refazer a conta](dados/LEIA-ME.md).

## Como rodar

Requer Node.js 22.18 ou mais recente.

```bash
npm install
npm run dev
```

Sem configurar o Supabase, tudo funciona, menos a conta e a conversa entre usuárias.

| Comando | O que faz |
|---|---|
| `npm run build` | Confere os tipos e gera o site em `dist/` |
| `npm test` | Testa o resultado, o segundo match, os prazos e as páginas de cargo |
| `npm run test:db` | Testa as regras de acesso do banco (requer Postgres no Linux) |

## Como ativar o cadastro

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No **SQL Editor**, execute o conteúdo de `supabase/schema.sql`.
3. Em **Authentication > URL Configuration**, informe o endereço do site em *Site URL* e adicione `https://SEU-DOMINIO/perfil/` em *Redirect URLs*.
4. Em **Authentication**, mantenha a confirmação de e-mail ligada, defina senha mínima de 8 caracteres e configure um **SMTP próprio**. O envio padrão do Supabase só atende a equipe do projeto.
5. Copie `.env.example` para `.env` e preencha a URL e a chave **pública**. A chave secreta nunca entra aqui.
6. Opcional: para entrar com Google ou LinkedIn, ative **Google** e **LinkedIn (OIDC)** em **Authentication > Providers** e preencha `VITE_LOGIN_PROVIDERS=google,linkedin_oidc` no `.env`. Sem isso, os botões não aparecem.
7. No GitHub, em **Settings > Secrets and variables > Actions > Variables**, crie `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` e, se for o caso, `VITE_LOGIN_PROVIDERS`. O deploy automático usa esses valores.

## Como publicar na HostGator

Todo push na `main` testa, constrói e publica o site (`.github/workflows/deploy.yml`). No fim, o GitHub confere se o endereço mostra a versão nova; se não mostrar, a publicação aparece como falha.

O envio usa três segredos em **Settings > Secrets and variables > Actions**: `FTP_SERVER`, `FTP_USERNAME` e `FTP_PASSWORD`. A pasta da conta de FTP precisa ser a raiz do documento do domínio. Se o endereço do site mudar, troque `SITE_URL` no `deploy.yml`.

Para publicar à mão:

1. Rode `npm run build`.
2. No cPanel, abra o **Gerenciador de Arquivos** e entre em `public_html` (ou na pasta do domínio).
3. Envie todo o conteúdo de `dist/`, inclusive o arquivo oculto `.htaccess`.
4. Confirme que o endereço abre com `https://`.

## Curadoria

Ao conferir as oportunidades, atualize `CHECKED_ON` em `src/data/opportunities.ts`: é a data que aparece no site. Os salários têm a data da consulta em `src/data/careers.ts`.

Para criar um cargo, inclua-o em `careers.ts` e copie uma pasta de `carreiras/`, trocando nome, título e descrição. Os testes avisam se faltar a página.

## Privacidade

- O perfil começa oculto. Só vê outras pessoas quem também aceita aparecer, e só dentro dos mesmos círculos.
- Essas regras ficam no banco (`supabase/schema.sql`), não apenas na tela.
- O e-mail nunca aparece para outras pessoas, e a conta pode ser excluída a qualquer momento.
- O LinkedIn fica em uma tabela separada (`contacts`) e só é liberado quando as duas pessoas pediram para conversar.
- Denúncias ficam na tabela `reports`. Para suspender um perfil, marque `is_suspended` no painel do Supabase.

## Onde editar o conteúdo

| Conteúdo | Arquivo |
|---|---|
| Cards | `src/data/cards.ts` |
| Histórias e fontes | `src/data/circles.ts` |
| 200 mulheres de referência | `src/data/women.ts` |
| Cargos, salários e contratação | `src/data/careers.ts` |
| Cenas do dia a dia da página inicial | `src/data/everyday.ts` |
| Empresas com programas para mulheres | `src/data/companies.ts` |
| Comunidades | `src/data/communities.ts` |
| Mapa, iniciativas on-line e eventos | `src/data/initiatives.ts` |
| Projetos parceiros do Meninas Digitais (SBC) | `src/data/partners.ts` |
| Logos das comunidades | `src/data/logos.ts` e `src/assets/logos/` |
| Redes de outros países | `src/data/networks.ts` |
| Vocabulário | `src/data/terms.ts`; a ordem vem de `src/data/termViews.json`, gerado por `dados/termos.py` |
| Vagas, freelas, bolsas e cursos (somem após o prazo) | `src/data/opportunities.ts` |
| Opções de momento e sentimento | `src/data/profileOptions.ts` e `supabase/schema.sql` |
| Mercado e salários | `src/data/market.json`, gerado por `dados/mercado.py` |
| Páginas do menu e do rodapé | `src/data/resources.ts` |
| Notícias | `src/data/news.ts` |
| Vídeo do projeto | `src/pages/sobre.tsx` |

## Como participar

Você pode sugerir uma mulher, uma vaga ou um grupo, ou avisar sobre um erro, mesmo sem programar: veja [como contribuir](CONTRIBUTING.md). O projeto tem um [código de conduta](CODE_OF_CONDUCT.md) e uma [política de segurança](SECURITY.md).

## Créditos

A logo é desenho próprio (`src/components/Logo.tsx`; arquivos para uso fora do site em `logo/`). STEM e MATCH dividem o mesmo M. As letras partem da fonte Gabarito, de licença livre (SIL OFL).

As fontes das histórias e os créditos das imagens estão ao lado de cada foto. As fotos das outras mulheres vêm do Wikimedia Commons, com autoria e licença.

## Licença

O código usa a [licença MIT](LICENSE): você pode usar, mudar e distribuir, desde que mantenha o aviso de autoria.

A licença não cobre:

- o nome STEMatch e a logo;
- os textos do site, como histórias, biografias, cards e dicionário, que são de Helena de Oliveira Valanera;
- as fotos e as fontes, que seguem a licença de cada uma;
- os logos das comunidades, que pertencem a cada uma e só identificam os grupos.
