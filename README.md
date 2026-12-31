<div align="center">
  <a href="https://helenaovalanera1798497152000.1410095.meusitehostgator.com.br/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="logo/stematch-rosa.svg">
      <img src="logo/stematch-marinho.svg" alt="STEMatch" width="420">
    </picture>
  </a>

  <p><strong>E se você já fizer parte?</strong></p>
  <p>Um projeto para aproximar mulheres da ciência, tecnologia, engenharia e matemática a partir de experiências que já fazem parte da vida cotidiana.</p>
  <p>
    <a href="https://helenaovalanera1798497152000.1410095.meusitehostgator.com.br/">Abrir o site</a> ·
    <a href="https://helenaovalanera1798497152000.1410095.meusitehostgator.com.br/pitch/">Pitch</a> ·
    <a href="#arquitetura">Arquitetura</a> ·
    <a href="#uso-de-ia">Uso de IA</a> ·
    <a href="#como-rodar">Como rodar</a>
  </p>
</div>

![Página inicial do STEMatch: o título "Encontre o seu match em STEM" ao lado do primeiro card do quiz, "Já peguei uma receita ou um tutorial e fiz do meu jeito"](docs/imagens/quiz.webp)

Projeto individual de Helena de Oliveira Valanera, desenvolvido para o hackathon [Tech Sisters](https://www.instagram.com/tech.sisterss/), **Tema 03: plataforma de incentivo à entrada de mulheres em STEM**.

Vídeo do pitch: [assistir no YouTube](https://youtu.be/grkI9uO1Gms).

## Sumário

1. [Por que o STEMatch existe](#por-que-o-stematch-existe)
2. [Problema](#problema)
3. [Como atende ao tema](#como-atende-ao-tema)
4. [Iniciativas semelhantes](#iniciativas-semelhantes)
5. [Processo criativo](#processo-criativo)
6. [Funcionalidades](#funcionalidades)
7. [Arquitetura](#arquitetura)
8. [Decisões técnicas](#decisões-técnicas)
9. [Dados e fontes](#dados-e-fontes)
10. [Privacidade e segurança](#privacidade-e-segurança)
11. [Acessibilidade](#acessibilidade)
12. [Uso de IA](#uso-de-ia)
13. [Como rodar](#como-rodar)
14. [Limites conhecidos](#limites-conhecidos)
15. [Licença e créditos](#licença-e-créditos)

## Por que o STEMatch existe

A ideia surgiu de uma experiência pessoal durante a graduação em Engenharia de Produção. Mesmo dentro do curso, ainda havia a dúvida se STEM era um caminho possível. A resposta veio ao perceber que organizar informações em planilhas, identificar padrões e adaptar processos já faziam parte do cotidiano antes da faculdade, sem que isso fosse reconhecido como STEM.

Muitas mulheres nem chegam a considerar essas áreas, vistas como um lugar de programadores, gênios da matemática e cientistas. O STEMatch existe para mostrar a relação entre o que elas já fazem e o que se faz em STEM. Em vez de perguntar se a pessoa leva jeito, o projeto pergunta: **o que você já fez?**

A história também está no site, em [Por que o STEMatch existe](https://helenaovalanera1798497152000.1410095.meusitehostgator.com.br/sobre/).

## Problema

No Brasil, as mulheres são 22% das pessoas ocupadas em STEM. A desigualdade também aparece na remuneração: em cargos de nível superior, a mediana mensal é de R$ 5.130 para mulheres e de R$ 7.290 para homens. Os valores foram calculados a partir dos microdados do IBGE, com o recorte descrito em [Dados e fontes](#dados-e-fontes).

Existem iniciativas que oferecem cursos, oportunidades profissionais e redes de apoio para mulheres em STEM. O STEMatch parte de uma etapa anterior: o momento em que uma mulher ainda não considera essas áreas como possibilidades de carreira. O ponto de partida são atividades e conhecimentos que ela já usa no cotidiano, relacionados às quatro áreas de STEM.

## Como atende ao tema

O tema do hackathon propõe incentivar a entrada de mulheres em STEM. O projeto acompanha etapas diferentes dessa aproximação.

| Dúvida inicial | Recurso oferecido | Página |
|---|---|---|
| Será que STEM tem a ver comigo? | Quiz com 12 situações cotidianas, sem cadastro | `/` |
| Existem mulheres com trajetórias parecidas com a minha? | Seis perfis por resultado, selecionados entre 200 figuras públicas | `/` e `/mulheres/` |
| Que profissões existem nessas áreas? | 14 carreiras, com rotina, primeiro passo e remuneração | `/carreiras/` |
| Como está o mercado de trabalho? | Emprego e remuneração por estado, com a diferença entre homens e mulheres | `/perspectivas/` |
| Onde posso começar? | Vagas, bolsas, cursos e mentorias, com links oficiais | `/vagas/` |
| Existem mulheres e iniciativas perto de mim? | Grupos, projetos, eventos e comunidades por estado | `/mapa/` |
| O que significam os termos da área? | Dicionário com 100 termos técnicos e exemplos cotidianos | `/dicionario/` |

## Iniciativas semelhantes

Em dezembro de 2026, foi feito um levantamento de iniciativas de formação, inserção profissional e incentivo à participação feminina em STEM. A comparação usa o que as organizações e a imprensa divulgaram. Não foi verificado se todas continuam ativas.

| Iniciativa | Atuação | Público | Relação com o STEMatch |
|---|---|---|---|
| [ConsCientistas](https://solve.mit.edu/solutions/67140) (Brasil) | Calendário de eventos, materiais, bolsas, cursos e oficinas em escolas | Meninas | Também reúne oportunidades, com foco no ambiente escolar |
| [PretaLab](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Capacitação, rede de profissionais e acesso ao mercado | Mulheres negras que atuam ou querem atuar em tecnologia | Formação e inserção profissional em tecnologia |
| [WoMakersCode](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Cursos, certificações e mentoria de carreira | Mulheres na tecnologia | Formação e desenvolvimento de carreira |
| [PrograMaria](https://www.cnnbrasil.com.br/economia/money/tecnologia/conheca-6-iniciativas-que-apoiam-mulheres-na-tecnologia/) (Brasil) | Cursos e eventos | Quem quer começar ou migrar para tecnologia | Aprendizagem e entrada na área |
| [FemSTEM](https://solve.mit.edu/solutions/72087) (Estados Unidos) | Trilhas personalizadas com IA e projetos práticos | Meninas e jovens em idade escolar | Foco educacional, com aprendizagem personalizada |
| [PowHerSTEM](https://carleton.ca/news/story/student-designed-digital-platform-aims-to-inspire-girls-to-enter-stem/) (Canadá) | Informações sobre carreiras e contato com profissionais | Meninas de 11 a 19 anos | Uso de referências femininas desde a adolescência |

O STEMatch se diferencia pelo ponto de partida: relaciona experiências cotidianas a competências usadas em STEM antes de apresentar profissões e formação. Por isso, também pode encaminhar para outras iniciativas. Uma participante pode descobrir um interesse no quiz e depois procurar um curso da PrograMaria ou da WoMakersCode.

A comparação ainda não abrange plataformas generalistas de emprego e cursos.

## Processo criativo

O quiz parte da pergunta apresentada em [Por que o STEMatch existe](#por-que-o-stematch-existe): o que você já fez?

A hipótese de desenvolvimento é que perguntar diretamente sobre interesse em tecnologia ou afinidade com matemática pode afastar quem ainda não se identifica com essas áreas. O quiz apresenta situações comuns, e a participante responde se já fez ou não cada uma.

Algumas decisões foram revistas durante o desenvolvimento:

| Versão inicial | Versão implementada | Razão da mudança |
|---|---|---|
| Apresentação do projeto na abertura | Quiz na primeira tela | Apresentar a proposta pela interação |
| Quatro mulheres como referências: Ada Lovelace, Bertha Lutz, Enedina Marques e Katherine Johnson | As quatro referências e uma seleção de 200 mulheres | Ampliar trajetórias, regiões e momentos profissionais |
| Remuneração geral por cargo | Remuneração feminina e diferença salarial por estado | Mostrar também as desigualdades do mercado |
| Menu lateral com todos os recursos | Navegação horizontal, na ordem das etapas de descoberta | Facilitar a localização do próximo recurso |

Na marca, STEM e MATCH compartilham o M, posicionado no encontro de dois círculos: as áreas de conhecimento e as mulheres que se aproximam delas. O círculo também aparece nos cards do quiz e nos resultados. A paleta combina rosa-claro e azul-marinho.

## Funcionalidades

| Resultado do quiz | Salários por estado |
|---|---|
| ![Resultado com maior afinidade em computação e o retrato de Ada Lovelace](docs/imagens/resultado.webp) | ![Mapa do Brasil com o salário mediano das mulheres por estado](docs/imagens/mapa-salarios.webp) |

### Quiz de afinidade

São 12 situações, três para cada área de STEM. O resultado mostra a afinidade com cada área e, em caso de empate, a participante escolhe qual explorar primeiro. O quiz não é uma avaliação vocacional e não mede capacidade ou talento.

### Mulheres em STEM

A lista reúne 200 figuras públicas com atuação em STEM que pode ser confirmada em uma fonte pública. Há filtros por momento de carreira e região, além de links para consulta. O momento de carreira é uma classificação do projeto, feita a partir da fonte.

### Carreiras e perspectivas

São 14 profissões, com atividades, rotina, primeiro passo e remuneração. A página de perspectivas complementa com indicadores de mercado e diferença salarial por estado.

### Oportunidades

Vagas, bolsas, cursos e mentorias levam à página da organização responsável. O que tem prazo sai do site quando a inscrição termina.

### Meu espaço

O feed considera a área, o momento profissional e os objetivos informados no perfil. Cada recomendação mostra por que foi selecionada.

### Minhas GirlMatches

Apresenta usuárias da mesma área, ordenadas pelo que têm em comum no perfil. Essa ordem é uma aproximação baseada nos dados cadastrados e não mede compatibilidade pessoal. O LinkedIn só é exibido quando as duas aceitam conversar.

## Arquitetura

O site é estático, com várias páginas HTML geradas pelo Vite. Pode ser hospedado em serviços convencionais, e os recursos públicos não dependem de um servidor de aplicação. A autenticação e a interação entre usuárias usam o Supabase.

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
| Interface | React 19, TypeScript, Tailwind CSS 4 e Motion |
| Construção | Vite 8, com múltiplas páginas de entrada |
| Autenticação e banco | Supabase, com Postgres e Row Level Security |
| Processamento de dados | Python e microdados do IBGE |
| Hospedagem e entrega | HostGator, GitHub Actions e FTPS |
| Testes | `node --test` e testes SQL |

```text
src/
  account/      área logada
  components/   componentes compartilhados
  data/         conteúdo e fontes
  home/         seções da página inicial
  lib/          regras de negócio
  pages/        entradas das páginas
dados/          scripts de processamento em Python
supabase/       esquema, políticas de acesso e testes
```

## Decisões técnicas

O resultado do quiz é a contagem de respostas "Já fiz" em cada área, implementada em [`match.ts`](src/lib/match.ts). O cálculo não depende de serviços externos, e as mesmas respostas sempre produzem o mesmo resultado.

A seleção das seis mulheres fica em [`pickWomen.ts`](src/lib/pickWomen.ts). Entram na escolha apenas mulheres da área do resultado. Têm preferência as que atuam em um tema marcado no quiz e as que têm foto ou links. Repetir a região ou o momento de carreira de outra já escolhida reduz a pontuação, e cada grupo tem no máximo uma pioneira, a menos que a participante filtre por elas.

A afinidade entre usuárias é calculada em [`affinity.ts`](src/lib/affinity.ts): três pontos para o mesmo momento profissional, três para o mesmo sentimento, dois para a mesma cidade e um para cada objetivo ou interesse em comum.

Vagas, profissões e perfis ficam em arquivos TypeScript dentro de `src/data/`. O build falha quando falta um campo obrigatório, o que impede a publicação de um registro incompleto.

O quiz e as páginas públicas continuam funcionando se o Supabase ficar indisponível. A publicação é feita pelo GitHub Actions, e o [`deploy.yml`](.github/workflows/deploy.yml) confere se o endereço mostra a versão nova depois do envio.

## Dados e fontes

Os indicadores de participação e remuneração vêm da PNAD Contínua, do IBGE. O processamento está em [`dados/mercado.py`](dados/mercado.py), e o resultado é gravado em `src/data/market.json`.

| Critério | Definição usada |
|---|---|
| Ocupações em STEM | Grupos 21, 25, 31 e 35 da classificação de ocupações do IBGE (COD): ciências, engenharia, arquitetura, design e tecnologia da informação, de nível superior e técnico. Saúde e ensino não entram |
| População | Pessoas ocupadas, com ou sem carteira assinada. A PNAD Contínua considera quem tem 14 anos ou mais |
| Período | Média do 4º trimestre de 2025 ao 3º trimestre de 2026 |
| Remuneração | Rendimento bruto habitual do trabalho principal, só em cargos de nível superior (grupos 21 e 25), a preços do 3º trimestre de 2026 |
| Amostra mínima | 100 entrevistas com mulheres. Abaixo disso, o estado aparece sem estimativa salarial |

O [passo a passo para refazer o cálculo](dados/LEIA-ME.md) inclui os arquivos necessários, os limites e a conferência com as tabelas do IBGE.

A remuneração de cada profissão vem do Portal Salário, que usa registros do Novo Caged. São fontes com metodologias diferentes: a PNAD é uma pesquisa por amostra e inclui trabalho informal, e o Novo Caged registra admissões e desligamentos com carteira assinada. Os valores das duas não devem ser comparados entre si. A data de consulta aparece no site.

Perfis, oportunidades e comunidades têm link para a fonte.

## Privacidade e segurança

As respostas do quiz são armazenadas somente no navegador.

O perfil começa oculto. Para ver outras usuárias, a participante também precisa aceitar aparecer, e a visualização é limitada a quem tem uma área em comum.

As permissões são aplicadas no banco, pelas políticas de Row Level Security definidas em [`schema.sql`](supabase/schema.sql). O LinkedIn fica em uma tabela separada, acessível somente depois que as duas aceitam. O e-mail não é disponibilizado para outras usuárias, e a conta pode ser excluída a qualquer momento.

A comunicação de falhas está descrita na [política de segurança](SECURITY.md).

## Acessibilidade

A navegação pode ser feita pelo teclado, com indicador visível de foco. As animações respeitam a preferência do sistema por movimento reduzido. Mapas, gráficos e etiquetas têm informação em texto, além da cor.

Os textos usam a Atkinson Hyperlegible, fonte desenvolvida com foco em legibilidade.

## Uso de IA

Ferramentas de inteligência artificial foram usadas na pesquisa, no conteúdo e na implementação. Grande parte do código foi escrita com um assistente de IA.

| Etapa | Aplicação |
|---|---|
| Pesquisa | Levantamento de iniciativas semelhantes, das 200 mulheres, das oportunidades e das comunidades |
| Conteúdo | Redação e revisão dos textos do site e da documentação |
| Identidade visual | Desenho das opções de logo e dos arquivos finais |
| Interface | Escrita e revisão dos componentes em React, TypeScript e Tailwind CSS |
| Regras de negócio | Implementação do quiz, da seleção de perfis, do cálculo de afinidade e do feed |
| Banco de dados | Esquema e políticas de acesso do Postgres |
| Dados | Script em Python para processar os microdados do IBGE |
| Qualidade | Testes automatizados e verificação em diferentes resoluções |
| Entrega | Configuração do GitHub Actions e da publicação |

O problema, o público e a proposta foram definidos pela autora. Também foram dela a escolha da marca, a avaliação das versões na prévia e a decisão sobre o que entrou no produto.

O STEMatch não usa IA para gerar resultados ou recomendações. O quiz, a seleção de perfis e o feed seguem as regras descritas em [Decisões técnicas](#decisões-técnicas), e as respostas das participantes não são enviadas a modelos de IA.

## Como rodar

Requisito: Node.js 22.18 ou superior.

```bash
npm install
npm run dev
```

Sem as credenciais do Supabase, o quiz e as páginas públicas funcionam normalmente. O cadastro e a interação entre participantes dependem dessa configuração.

| Comando | Finalidade |
|---|---|
| `npm run build` | Valida os tipos e gera os arquivos em `dist/` |
| `npm test` | Testa o quiz, a afinidade, os prazos, o feed, o mercado e as páginas de carreira |
| `npm run test:db` | Testa as políticas de acesso do banco (requer Postgres no Linux) |

A configuração do Supabase, a publicação e a manutenção do conteúdo estão em [Operação e conteúdo](docs/operacao.md).

## Limites conhecidos

- O projeto ainda não passou por pesquisa formal com usuárias.
- Os testes com leitores de tela ainda precisam ser feitos.
- A lista de mulheres é desigual entre as regiões do Brasil: 76 são do Sudeste, 7 do Norte e 8 do Centro-Oeste.
- A atualização das oportunidades é manual. A data da última conferência aparece na página.
- A comparação salarial reúne ocupações e jornadas diferentes. Ela mostra a diferença observada, sem identificar as causas.

## Licença e créditos

O código-fonte está sob a [licença MIT](LICENSE), que permite uso, modificação e distribuição, desde que o aviso de autoria seja preservado.

A licença não cobre:

- o nome STEMatch e sua identidade visual;
- os textos do site, incluindo histórias, biografias, cards e verbetes do dicionário;
- fotografias e fontes, que seguem as próprias licenças;
- logotipos de comunidades e organizações, usados apenas para identificação.

As letras da logo partem da fonte Gabarito, distribuída sob a SIL Open Font License. Os arquivos estão em [`logo/`](logo). As fontes biográficas e os créditos das imagens aparecem junto de cada conteúdo no site.

Sugestões de mulheres, oportunidades e comunidades podem ser enviadas conforme o guia de [como contribuir](CONTRIBUTING.md). O projeto também tem um [código de conduta](CODE_OF_CONDUCT.md).
