<div align="center">
  <a href="https://helenaovalanera1798497152000.1410095.meusitehostgator.com.br/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="logo/stematch-rosa.svg">
      <img src="logo/stematch-marinho.svg" alt="STEMatch" width="420">
    </picture>
  </a>

  <p><strong>E se você já fizer parte?</strong></p>
  <p>Plataforma que ajuda mulheres a se reconhecerem em ciência, tecnologia, engenharia e matemática.</p>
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

De cada 100 pessoas que trabalham em STEM no Brasil, 22 são mulheres. Em cargos de nível superior, a mediana salarial delas é de R$ 5.130 por mês, e a deles, de R$ 7.290 ([cálculo com microdados do IBGE](dados/LEIA-ME.md)).

Já existem cursos, vagas e comunidades para mulheres na área. Eles alcançam quem já pensou em entrar. O STEMatch trata do passo anterior: a mulher que ainda não se vê ali.

## Como atende ao tema

O tema pede incentivo à **entrada**. Cada etapa responde a uma dúvida que vem antes da inscrição em um curso ou em uma vaga.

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

Levantamento feito em dezembro de 2026, a partir do que cada iniciativa ou a imprensa publicou.

| Iniciativa | O que oferece | Público | Diferença para o STEMatch |
|---|---|---|---|
| [ConsCientistas](https://solve.mit.edu/solutions/67140) (Brasil) | Calendário de eventos, materiais, bolsas, cursos e oficinas em escolas | Meninas | Também reúne oportunidades, mas para quem está na escola |
| [PretaLab](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Capacitação, rede de profissionais e acesso ao mercado | Mulheres negras na tecnologia ou que querem entrar | Foco em tecnologia e em formação |
| [WoMakersCode](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Cursos, certificações e mentoria de carreira | Mulheres na tecnologia | Foco em tecnologia e em formação |
| [PrograMaria](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Cursos e eventos | Quem quer começar ou mudar de carreira na tecnologia | Foco em tecnologia e em formação |
| [FemSTEM](https://solve.mit.edu/solutions/72087) (Estados Unidos) | Trilhas de estudo personalizadas por IA e projetos práticos | Meninas e jovens na educação básica | Plataforma de ensino |
| [PowHerSTEM](https://carleton.ca/news/story/student-designed-digital-platform-aims-to-inspire-girls-to-enter-stem/) (Canadá) | Informações sobre carreiras e contato com mulheres da área | Meninas de 11 a 19 anos | Também usa referências, mas para adolescentes |

O STEMatch começa antes do curso: parte do que a mulher já fez no dia a dia, cobre quatro áreas de STEM e só depois mostra carreiras, salários e oportunidades. Nas fontes consultadas, nenhuma dessas iniciativas descreve esse ponto de partida. As que oferecem formação são um próximo passo para a usuária, e não só concorrentes.

O levantamento não cobre plataformas gerais de vagas e cursos.

## Processo criativo

**Ponto de partida.** A autora cursava engenharia e ainda não sabia se STEM era para ela. Depois percebeu que já praticava isso antes da faculdade, por exemplo ao mexer com planilhas. Dessa experiência saiu a pergunta do projeto: *o que você já fez?*

**Do problema ao quiz.** A hipótese do projeto é que "você gosta de tecnologia?" afasta quem já acha que não leva jeito. Por isso, cada card descreve uma situação comum, como refazer uma conta que parecia errada, e pede só "Já fiz" ou "Não fiz". São três cards por área, com o mesmo peso.

**O que mudou no caminho**

| Antes | Depois | Motivo |
|---|---|---|
| Página de apresentação na abertura | Quiz na primeira tela | Quem chega entende a proposta ao responder |
| Quatro referências: Ada Lovelace, Bertha Lutz, Enedina Marques e Katherine Johnson | As quatro, mais uma lista de 200 mulheres | Mostrar regiões, idades e momentos de carreira diferentes |
| Salário geral por cargo | Salário das mulheres e diferença para os homens, por estado | Mostrar também a parte difícil |
| Menu lateral com todos os recursos | Menu em uma linha, na ordem das dúvidas | Deixar claro o próximo passo |

**Marca.** STEM e MATCH dividem o mesmo M, que fica no encontro de dois círculos: a área e a mulher. O círculo se repete no card do quiz e no resultado. A paleta usa rosa-claro e azul-marinho.

## Funcionalidades

| Resultado do quiz | Salários por estado |
|---|---|
| ![Resultado com maior afinidade em computação e o retrato de Ada Lovelace](docs/imagens/resultado.webp) | ![Mapa do Brasil com o salário mediano das mulheres por estado](docs/imagens/mapa-salarios.webp) |

- **Quiz e resultado:** afinidade nas quatro áreas. Em caso de empate, a usuária escolhe.
- **Mulheres da área:** filtros por momento de carreira e lugar, com links e fontes.
- **Oportunidades:** itens com prazo somem do site depois do último dia de inscrição.
- **Meu espaço:** feed com oportunidades e notícias, escolhido pela área, pelo momento e pelo que ela procura. Cada sugestão explica por que apareceu.
- **Minhas GirlMatches:** usuárias da mesma área, em ordem de afinidade. O LinkedIn só aparece quando as duas querem conversar.

O quiz não é teste vocacional: não dá nota nem mede talento.

## Arquitetura

O site é estático e tem uma página HTML por rota. Só a área logada depende de um serviço externo.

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

- **Regras em funções puras.** O resultado soma os "Já fiz" de cada área ([`match.ts`](src/lib/match.ts)). Respostas iguais dão sempre o mesmo resultado, e dá para testar sem abrir o navegador.
- **Variedade no grupo de mulheres.** A cada escolha, [`pickWomen.ts`](src/lib/pickWomen.ts) tira pontos de quem repete região ou momento de carreira. Assim, o resultado não mostra só um perfil.
- **Afinidade entre usuárias explicável.** Momento e sentimento valem 3 pontos cada, a cidade vale 2 e cada objetivo ou interesse em comum vale 1 ([`affinity.ts`](src/lib/affinity.ts)).
- **Conteúdo em arquivos tipados.** Vagas, cargos e mulheres ficam em `src/data/`. O TypeScript acusa campo faltando antes de publicar.
- **Site estático.** Abre em hospedagem comum, e o quiz funciona mesmo se o Supabase estiver fora do ar.
- **Publicação conferida.** O deploy só termina com sucesso quando o endereço mostra a versão nova ([`deploy.yml`](.github/workflows/deploy.yml)).

## Dados e fontes

- **Mercado e salários:** PNAD Contínua, do IBGE, calculados em [`dados/mercado.py`](dados/mercado.py). O [método, os limites e a conferência](dados/LEIA-ME.md) estão documentados. Estados com menos de 100 entrevistas com mulheres aparecem sem salário.
- **Cargos e contratação:** Portal Salário, com dados do Novo Caged. A data da consulta aparece no site.
- **Mulheres, vagas e comunidades:** curadoria com link para a fonte.

## Privacidade e segurança

- As respostas do quiz ficam só no navegador.
- O perfil começa oculto. Só vê outras usuárias quem também aceita aparecer, e só dentro da mesma área.
- As regras de acesso ficam no banco ([`schema.sql`](supabase/schema.sql)), e não apenas na tela.
- O LinkedIn fica em uma tabela separada e só é liberado quando as duas pessoas aceitam.
- O e-mail nunca aparece para outras usuárias, e a conta pode ser excluída a qualquer momento.

Para relatar uma falha, veja a [política de segurança](SECURITY.md).

## Acessibilidade

- Navegação pelo teclado e foco visível.
- Animações reduzidas para quem escolhe isso no sistema.
- Cores acompanhadas de texto em mapas, gráficos e etiquetas.
- Fonte Atkinson Hyperlegible, criada para facilitar a leitura.

## Uso de IA

A IA apoiou o projeto nestas partes:

| Parte | Como a IA foi usada |
|---|---|
| Pesquisa | Busca de plataformas concorrentes |
| Interface | Escrita e revisão de componentes em React, TypeScript e Tailwind CSS |
| Regras do site | Implementação do resultado, da escolha das mulheres, da afinidade e do feed |
| Banco de dados | Escrita do esquema e das regras de acesso no Postgres |
| Dados | Script em Python que lê os microdados do IBGE |
| Qualidade | Testes automáticos, busca de erros e conferência em telas de computador e celular |
| Entrega | Configuração do GitHub Actions e da publicação |

A autora definiu o problema, o público e a proposta, escolheu a marca, avaliou cada versão na prévia e decidiu o que entrou no produto.

**O STEMatch não usa IA em funcionamento.** O quiz, as recomendações e o feed seguem as regras descritas em [Decisões técnicas](#decisões-técnicas). Nenhuma resposta das usuárias vai para um modelo de IA.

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
| `npm test` | Testa o quiz, a afinidade, os prazos, o feed, o mercado e as páginas de cargo |
| `npm run test:db` | Testa as regras de acesso do banco (requer Postgres no Linux) |

Para ativar o cadastro, publicar ou editar o conteúdo, veja [Operação e conteúdo](docs/operacao.md).

## Limites conhecidos

- Ainda não houve pesquisa formal com usuárias.
- Falta testar com leitor de tela.
- A curadoria é manual: a data da última conferência aparece na página de vagas.
- A comparação salarial junta funções e jornadas diferentes. Ela mostra a distância, não a causa.

## Licença e créditos

O código usa a [licença MIT](LICENSE): você pode usar, mudar e distribuir, desde que mantenha o aviso de autoria.

A licença não cobre:

- o nome STEMatch e a logo;
- os textos do site, como histórias, biografias, cards e dicionário, que são de Helena de Oliveira Valanera;
- as fotos e as fontes, que seguem a licença de cada uma;
- os logos das comunidades, que pertencem a cada uma e só identificam os grupos.

A logo é desenho próprio, com letras a partir da fonte Gabarito, de licença livre (SIL OFL). Os arquivos estão em [`logo/`](logo). As fontes das histórias e os créditos das imagens aparecem ao lado de cada foto no site.

Para sugerir uma mulher, uma vaga ou um grupo, veja [como contribuir](CONTRIBUTING.md). O projeto tem um [código de conduta](CODE_OF_CONDUCT.md).
