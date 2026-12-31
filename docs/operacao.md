# Operação e conteúdo

Como ativar o cadastro, publicar e atualizar o STEMatch. A visão geral do projeto está no [README](../README.md).

## Como ativar o cadastro

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No **SQL Editor**, execute o conteúdo de [`supabase/schema.sql`](../supabase/schema.sql).
3. Em **Authentication > URL Configuration**, informe o endereço do site em *Site URL* e adicione `https://SEU-DOMINIO/perfil/` em *Redirect URLs*.
4. Em **Authentication**, mantenha a confirmação de e-mail ligada, defina senha mínima de 8 caracteres e configure um **SMTP próprio**. O envio padrão do Supabase tem limites, e as mensagens podem cair no spam.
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
