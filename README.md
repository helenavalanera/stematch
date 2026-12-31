<div align="center">
  <a href="https://helenaovalanera1798497152000.1410095.meusitehostgator.com.br/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="logo/stematch-rosa.svg">
      <img src="logo/stematch-marinho.svg" alt="STEMatch" width="420">
    </picture>
  </a>

  <p><strong>E se você já fizer parte?</strong></p>
  <p>Um site para mulheres que ainda não se veem em ciência, tecnologia, engenharia ou matemática.</p>
  <p>
    <a href="https://helenaovalanera1798497152000.1410095.meusitehostgator.com.br/">Abrir o site</a> ·
    <a href="#arquitetura">Arquitetura</a> ·
    <a href="#uso-de-ia">Uso de IA</a> ·
    <a href="#como-rodar">Como rodar</a>
  </p>
</div>

![Página inicial do STEMatch: o título "Encontre o seu match em STEM" ao lado do primeiro card do quiz, "Já peguei uma receita ou um tutorial e fiz do meu jeito"](docs/imagens/quiz.webp)

Projeto individual de Helena de Oliveira Valanera para o hackathon [Tech Sisters](https://www.instagram.com/tech.sisterss/), **Tema 03: plataforma de incentivo à entrada de mulheres em STEM**.

## Sumário

1. [Problema](#problema)
2. [Como atende ao tema](#como-atende-ao-tema)
3. [Iniciativas semelhantes](#iniciativas-semelhantes)
4. [Processo criativo](#processo-criativo)
5. [Funcionalidades](#funcionalidades)
6. [Arquitetura](#arquitetura)
7. [Decisões técnicas](#decisões-técnicas)
8. [Dados e fontes](#dados-e-fontes)
9. [Privacidade e segurança](#privacidade-e-segurança)
10. [Acessibilidade](#acessibilidade)
11. [Uso de IA](#uso-de-ia)
12. [Como rodar](#como-rodar)
13. [Limites conhecidos](#limites-conhecidos)
14. [Licença e créditos](#licença-e-créditos)

## Problema

De cada 100 pessoas que trabalham em STEM no Brasil, 22 são mulheres. Em cargos de nível superior, a mediana salarial delas é de R$ 5.130 por mês. A deles é de R$ 7.290. A conta usa os [microdados do IBGE](dados/LEIA-ME.md).

Já tem curso, vaga e comunidade para mulheres na área, só que quase tudo isso chega a quem já pensou em entrar. O STEMatch foi feito para quem ainda acha que STEM é coisa de outra pessoa.

## Como atende ao tema

O tema fala em entrada. Por isso, o site foi organizado pelas perguntas que aparecem antes de alguém se inscrever em um curso ou em uma vaga:

| Dúvida | Resposta do STEMatch | Página |
|---|---|---|
| Isso é para mim? | Quiz com 12 situações do cotidiano, sem cadastro | `/` |
| Quem se parece comigo? | Seis mulheres da área, escolhidas entre 200 figuras públicas | `/` e `/mulheres/` |
| Que trabalho é esse? | 14 cargos, com rotina, primeiro passo e salário | `/carreiras/` |
| Há mercado? Quanto paga? | Mapas de mercado e salário por estado, com a diferença entre homens e mulheres | `/perspectivas/` |
| Por onde começo? | Vagas, bolsas, cursos e mentorias, com link oficial | `/vagas/` |
| Quem vai comigo? | Grupos e projetos por estado, eventos e comunidades | `/mapa/` |
| E se eu não entender os termos? | 100 palavras técnicas com exemplos do dia a dia | `/dicionario/` |

## Iniciativas semelhantes

Em dezembro de 2026, foi feita uma busca por iniciativas parecidas. A tabela usa o que cada iniciativa ou a imprensa publicou.

| Iniciativa | O que oferece | Público | Diferença para o STEMatch |
|---|---|---|---|
| [ConsCientistas](https://solve.mit.edu/solutions/67140) (Brasil) | Calendário de eventos, materiais, bolsas, cursos e oficinas em escolas | Meninas | Também reúne oportunidades, mas para quem está na escola |
| [PretaLab](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Capacitação, rede de profissionais e acesso ao mercado | Mulheres negras na tecnologia ou que querem entrar | Foco em tecnologia e em formação |
| [WoMakersCode](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Cursos, certificações e mentoria de carreira | Mulheres na tecnologia | Foco em tecnologia e em formação |
| [PrograMaria](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Cursos e eventos | Quem quer começar ou mudar de carreira na tecnologia | Foco em tecnologia e em formação |
| [FemSTEM](https://solve.mit.edu/solutions/72087) (Estados Unidos) | Trilhas de estudo personalizadas por IA e projetos práticos | Meninas e jovens na educação básica | Plataforma de ensino |
| [PowHerSTEM](https://carleton.ca/news/story/student-designed-digital-platform-aims-to-inspire-girls-to-enter-stem/) (Canadá) | Informações sobre carreiras e contato com mulheres da área | Meninas de 11 a 19 anos | Também usa referências, mas para adolescentes |

A diferença está em onde cada uma começa. O STEMatch pergunta o que a mulher já fez no dia a dia, vale para quatro áreas de STEM e deixa carreira, salário e vaga para depois. Esse começo não aparece descrito nas fontes consultadas. Quem termina o quiz pode muito bem seguir para um curso da PrograMaria ou da WoMakersCode.

Ainda falta comparar com sites gerais de vagas e cursos.

## Processo criativo

A ideia nasceu de uma dúvida pessoal, na época da faculdade de engenharia: STEM era mesmo para mim? A pesquisa mostrou que essa prática já existia antes do curso, nas planilhas do dia a dia. Daí veio a pergunta do quiz: o que você já fez?

A hipótese é que perguntar "você gosta de tecnologia?" afasta quem já acha que não leva jeito. Por isso, cada card descreve uma situação comum, como refazer uma conta que parecia errada, e a resposta é "Já fiz" ou "Não fiz". São três cards por área.

Muita coisa mudou até chegar aqui:

| Antes | Depois | Motivo |
|---|---|---|
| Página de apresentação na abertura | Quiz na primeira tela | Respondendo, a pessoa entende do que se trata |
| Quatro referências: Ada Lovelace, Bertha Lutz, Enedina Marques e Katherine Johnson | As quatro, mais uma lista de 200 mulheres | Ter gente de outras regiões, idades e momentos de carreira |
| Salário geral por cargo | Salário das mulheres e diferença para os homens, por estado | A parte difícil também precisa aparecer |
| Menu lateral com todos os recursos | Menu em uma linha, na ordem das dúvidas | Deixar claro o próximo passo |

Na logo, STEM e MATCH dividem o mesmo M, que fica no encontro de dois círculos, a área e a mulher. O círculo volta no card do quiz e no resultado. As cores são rosa-claro e azul-marinho.

## Funcionalidades

| Resultado do quiz | Salários por estado |
|---|---|
| ![Resultado com maior afinidade em computação e o retrato de Ada Lovelace](docs/imagens/resultado.webp) | ![Mapa do Brasil com o salário mediano das mulheres por estado](docs/imagens/mapa-salarios.webp) |

- O quiz mostra a afinidade com cada uma das quatro áreas. Se der empate, ela escolhe.
- A lista de mulheres tem filtro por momento de carreira e lugar, com links e fontes.
- Vagas, bolsas e cursos com prazo saem do site quando a inscrição termina.
- Em "Meu espaço", o feed usa a área, o momento e o que ela procura. Cada sugestão diz por que apareceu.
- Em "Minhas GirlMatches", ela vê usuárias da mesma área. O LinkedIn só aparece quando as duas querem conversar.

O quiz não é teste vocacional. Ele não dá nota nem mede talento.

## Arquitetura

O site é estático, com uma página HTML por rota. Só a área logada precisa de um serviço externo, o Supabase.

```mermaid
flowchart TB
  subgraph fontes[Preparo dos dados]
    IBGE[Microdados da PNAD Contínua] --> PY[dados/mercado.py]
    PY --> JSON[src/data/market.json]
  end
  subgraph entrega[Entrega contínua]
    GH[Push na main] --> CI[GitHub Actions: testes e build]
    CI --> FTP[Envio por FTPS]
  end
  JSON --> CI
  FTP --> SITE[HostGator: site estático]
  SITE --> WEB[Navegador]
  WEB -->|respostas do quiz| LS[(localStorage)]
  WEB -->|conta e perfil| SB[(Supabase: autenticação e Postgres com RLS)]
```

| Camada | Tecnologia |
|---|---|
| Interface | React 19, TypeScript, Tailwind CSS 4, Motion |
| Construção | Vite 8, com várias páginas de entrada |
| Conta e banco | Supabase (autenticação e Postgres com Row Level Security) |
| Dados | Python, com microdados do IBGE |
| Hospedagem e entrega | HostGator, GitHub Actions e FTPS |
| Testes | `node --test` para as regras do site e SQL para as regras do banco |

```text
src/
  account/      área logada
  components/   peças usadas em mais de uma página
  data/         conteúdo e fontes
  home/         seções da página inicial
  lib/          regras: match, escolha das mulheres, afinidade, feed e prazos
  pages/        uma entrada por página
dados/          scripts em Python
supabase/       esquema, regras de acesso e testes do banco
```

## Decisões técnicas

O resultado do quiz é uma soma: conta os "Já fiz" de cada área ([`match.ts`](src/lib/match.ts)). Respostas iguais dão sempre o mesmo resultado, e dá para testar isso sem abrir o navegador.

Para o grupo de mulheres não ficar todo parecido, [`pickWomen.ts`](src/lib/pickWomen.ts) tira pontos de quem repete a região ou o momento de carreira de outra já escolhida.

Entre usuárias, a afinidade também é uma conta simples ([`affinity.ts`](src/lib/affinity.ts)): momento e sentimento em comum valem 3 pontos cada, a mesma cidade vale 2 e cada objetivo ou interesse igual vale 1.

Vagas, cargos e mulheres ficam em arquivos TypeScript, em `src/data/`. Se faltar um campo obrigatório, o build falha antes de publicar.

O site é estático porque assim roda em hospedagem comum, e o quiz continua funcionando se o Supabase cair. No fim de cada publicação, o [`deploy.yml`](.github/workflows/deploy.yml) abre o endereço e confere se a versão nova está lá.

## Dados e fontes

Os números de mercado e salário vêm da PNAD Contínua, do IBGE, e são calculados em [`dados/mercado.py`](dados/mercado.py). O [método e os limites](dados/LEIA-ME.md) estão explicados à parte. Estado com menos de 100 entrevistas com mulheres aparece sem salário.

Os dados dos cargos são do Portal Salário, que usa o Novo Caged. A data da consulta aparece no site.

Mulheres, vagas e comunidades têm link para a fonte.

## Privacidade e segurança

- As respostas do quiz ficam só no navegador.
- O perfil começa oculto. Para ver outras usuárias, ela também precisa aceitar aparecer, e só vê quem é da mesma área.
- Quem controla o acesso é o banco ([`schema.sql`](supabase/schema.sql)). Mexer na tela não libera nada.
- O LinkedIn fica em uma tabela separada, liberada só quando as duas aceitam.
- O e-mail não aparece para outras usuárias, e dá para excluir a conta a qualquer momento.

Achou uma falha? Veja a [política de segurança](SECURITY.md).

## Acessibilidade

Dá para usar o site pelo teclado, com o foco visível. Quem pede menos movimento no sistema vê menos animação. Mapas, gráficos e etiquetas têm texto junto da cor. A fonte dos textos é a Atkinson Hyperlegible, criada para facilitar a leitura.

## Uso de IA

A IA foi usada como apoio nestas partes:

| Parte | Como a IA foi usada |
|---|---|
| Pesquisa | Busca de plataformas concorrentes |
| Interface | Escrita e revisão de componentes em React, TypeScript e Tailwind CSS |
| Regras do site | Implementação do resultado, da escolha das mulheres, da afinidade e do feed |
| Banco de dados | Escrita do esquema e das regras de acesso no Postgres |
| Dados | Script em Python que lê os microdados do IBGE |
| Qualidade | Testes automáticos, busca de erros e conferência em telas de computador e celular |
| Entrega | Configuração do GitHub Actions e da publicação |

O problema, o público e a proposta são meus. Também foi escolhida a marca, testadas as versões na prévia e decidido o que entrava.

O site em si não usa IA. O quiz, as sugestões e o feed seguem as contas explicadas em [Decisões técnicas](#decisões-técnicas), e as respostas das usuárias não vão para nenhum modelo.

## Como rodar

Requer Node.js 22.18 ou mais recente.

```bash
npm install
npm run dev
```

Sem o Supabase configurado, só a conta e a conversa entre usuárias não funcionam.

| Comando | O que faz |
|---|---|
| `npm run build` | Confere os tipos e gera o site em `dist/` |
| `npm test` | Testa o quiz, a afinidade, os prazos, o feed, o mercado e as páginas de cargo |
| `npm run test:db` | Testa as regras de acesso do banco (requer Postgres no Linux) |

Para ativar o cadastro, publicar ou editar o conteúdo, veja [Operação e conteúdo](docs/operacao.md).

## Limites conhecidos

- Ainda não houve pesquisa formal com usuárias.
- Falta testar com leitor de tela.
- As vagas são atualizadas à mão. A data da última conferência aparece na página.
- A comparação de salários junta funções e jornadas diferentes. Ela mostra o tamanho da distância, mas não explica a causa.

## Licença e créditos

O código usa a [licença MIT](LICENSE): você pode usar, mudar e distribuir, desde que mantenha o aviso de autoria.

A licença não cobre:

- o nome STEMatch e a logo;
- os textos do site, como histórias, biografias, cards e dicionário, que são meus;
- as fotos e as fontes, que seguem a licença de cada uma;
- os logos das comunidades, que pertencem a cada uma e só identificam os grupos.

As letras da logo partem da fonte Gabarito, de licença livre (SIL OFL). Os arquivos estão em [`logo/`](logo). As fontes das histórias e os créditos das imagens aparecem ao lado de cada foto no site.

Para sugerir uma mulher, uma vaga ou um grupo, veja [como contribuir](CONTRIBUTING.md). O projeto tem um [código de conduta](CODE_OF_CONDUCT.md).
