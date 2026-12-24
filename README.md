# STEMatch

**E se você já fizer parte?**

Projeto individual para o hackathon Tech Sisters, Tema 03: plataforma de incentivo à entrada de mulheres em STEM (ciência, tecnologia, engenharia e matemática).

## O problema

STEM parece um lugar distante, feito só de programadores, gênios da matemática e cientistas. Por isso, muitas mulheres nem chegam a considerar essas áreas.

## A solução

O STEMatch começa pelo que ela já vive:

1. **Cards:** 8 situações sobre hobbies, séries e rotina, para arrastar ou tocar. Cada resposta desenha um pedaço de um círculo.
2. **Resultado:** com quais mulheres a rotina dela conversa. Uma das quatro principais (Ada Lovelace, Bertha Lutz, Enedina Marques ou Katherine Johnson) aparece junto de seis outras, escolhidas em uma lista de 200 para variar lugar, área e momento de carreira. Cada uma tem o que faz, fonte e, quando existe, canal público.
3. **Comunidades, vagas e notícias:** links reais, separados por área.
4. **Perfil (opcional):** guarda o círculo e os interesses e mostra pessoas do mesmo círculo.

Não é teste vocacional: não há nota, e um empate mostra todos os círculos empatados.

## Tecnologias

React, TypeScript, Vite, Tailwind CSS e Motion. Contas e perfis usam Supabase (autenticação e Postgres). O site é estático e fica na HostGator.

## Como rodar

Requer Node.js 22.18 ou mais recente.

```bash
npm install
npm run dev
```

Sem configurar o Supabase, tudo funciona, menos o cadastro, que fica escondido.

| Comando | O que faz |
|---|---|
| `npm run build` | Confere os tipos e gera o site em `dist/` |
| `npm test` | Testa o cálculo do resultado e os prazos das vagas |
| `npm run test:db` | Testa as regras de acesso do banco (requer Postgres no Linux) |

## Como ativar o cadastro

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No **SQL Editor**, execute o conteúdo de `supabase/schema.sql`.
3. Em **Authentication > URL Configuration**, informe o endereço do site em *Site URL* e adicione `https://SEU-DOMINIO/perfil/` em *Redirect URLs*.
4. Em **Authentication**, mantenha a confirmação de e-mail ligada, defina senha mínima de 8 caracteres e configure um **SMTP próprio**. O envio padrão do Supabase só atende a equipe do projeto.
5. Copie `.env.example` para `.env` e preencha a URL e a chave **pública**. A chave secreta nunca entra aqui.
6. Rode `npm run build` de novo e publique.

## Como publicar na HostGator

1. Rode `npm run build`.
2. No cPanel, abra o **Gerenciador de Arquivos** e entre em `public_html` (ou na pasta do domínio).
3. Envie todo o conteúdo de `dist/`, inclusive o arquivo oculto `.htaccess`.
4. Confirme que o endereço abre com `https://`.

## Privacidade

- O perfil começa oculto. Só vê outras pessoas quem também aceita aparecer, e só dentro dos mesmos círculos.
- Essas regras ficam no banco (`supabase/schema.sql`), não apenas na tela.
- O e-mail nunca aparece para outras pessoas, e a conta pode ser excluída a qualquer momento.
- Denúncias ficam na tabela `reports`. Para suspender um perfil, marque `is_suspended` no painel do Supabase.

## Onde editar o conteúdo

| Conteúdo | Arquivo |
|---|---|
| Cards | `src/data/cards.ts` |
| Histórias e fontes | `src/data/circles.ts` |
| 200 mulheres de referência | `src/data/women.ts` |
| Comunidades e cursos | `src/data/places.ts` |
| Vagas (somem após o prazo) | `src/data/jobs.ts` |
| Notícias | `src/data/news.ts` |
| Vídeo do pitch | `src/pages/pitch.tsx` |

## Créditos

As fontes das histórias e os créditos das imagens estão no rodapé do site.
