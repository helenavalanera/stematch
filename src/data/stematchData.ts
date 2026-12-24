export type CircleId = 'ada' | 'katherine' | 'enedina' | 'bertha';

export type AnswerType = 'already' | 'explore' | 'notyet';

export interface CircleInfo {
  id: CircleId;
  index: string;
  name: string;
  shortName: string;
  area: string;
  years: string;
  place: string;
  portrait: string;
  portraitAlt: string;
  accentHex: string;
  textClass: string;
  bgTintClass: string;
  borderTintClass: string;
  likedToDo: string;
  professionalWork: string;
  inYourLife: string;
  sourcesLabel: string;
  matchInvitation: string;
  startingPoint: string;
}

export interface SwipeCardItem {
  id: string;
  number: string;
  circleId: CircleId;
  categoryLabel: string;
  statement: string;
  hint: string;
  whisper: string;
  bridgeNote: string;
  resumePhrase: string;
}

export type OpportunityKind = 'curso' | 'bolsa' | 'bootcamp' | 'evento' | 'mentoria';
export type CareerMoment = 'inicio' | 'transicao' | 'ambos';

export interface OpportunityItem {
  id: string;
  title: string;
  organization: string;
  circleId: CircleId;
  kinds: OpportunityKind[];
  moment: CareerMoment;
  cadenceLabel: string;
  entryNote: string;
  description: string;
  url: string;
  domainLabel: string;
}

export interface CommunityItem {
  id: string;
  name: string;
  circleId: CircleId;
  formatLabel: string;
  description: string;
  firstStepTip: string;
  url: string;
  domainLabel: string;
}

export interface GentleActionItem {
  id: string;
  title: string;
  detail: string;
}

export const CIRCLE_ORDER: CircleId[] = ['ada', 'katherine', 'enedina', 'bertha'];

export const CIRCLES: Record<CircleId, CircleInfo> = {
  ada: {
    id: 'ada',
    index: '01',
    name: 'Ada Lovelace',
    shortName: 'Ada',
    area: 'Tecnologia',
    years: '1815–1852',
    place: 'Londres, Inglaterra',
    portrait: '/src/assets/images/circle_ada_lovelace_1798086715158.jpg',
    portraitAlt:
      'Retrato editorial ilustrado de Ada Lovelace em seu estudo com caderno aberto, engrenagens de latão e partituras musicais junto à janela',
    accentHex: '#1C5591',
    textClass: 'text-[var(--circle-ada-text)]',
    bgTintClass: 'bg-[var(--circle-ada-bg)]',
    borderTintClass: 'border-[var(--circle-ada-border)]',
    likedToDo:
      'Estudava música, gostava de cavalgar e defendia o que chamava de “ciência poética” — a ideia de unir imaginação e raciocínio. Na infância, chegou a desenhar o projeto de uma máquina voadora a vapor inspirada em aves.',
    professionalWork:
      'Em 1843, traduziu um artigo sobre a Máquina Analítica de Charles Babbage e escreveu notas três vezes maiores que o texto original. Nelas, incluiu um algoritmo passo a passo para calcular números de Bernoulli — reconhecido como o primeiro programa de computador publicado — e antecipou que máquinas poderiam manipular símbolos e até compor música.',
    inYourLife:
      'Aparece quando você junta criatividade com lógica, adapta um tutorial para o seu jeito ou imagina como uma ferramenta simples poderia resolver algo muito maior.',
    sourcesLabel: 'Encyclopædia Britannica · Computer History Museum',
    matchInvitation:
      'Suas respostas dialogam com a mistura que moveu Ada: imaginar possibilidades novas usando estrutura e curiosidade.',
    startingPoint:
      'Começar em tecnologia não exige saber programar agora — basta dar o primeiro passo explorando ferramentas no-code, lógica de produto ou uma conversa aberta em comunidade.',
  },
  katherine: {
    id: 'katherine',
    index: '02',
    name: 'Katherine Johnson',
    shortName: 'Katherine',
    area: 'Matemática e dados',
    years: '1918–2020',
    place: 'Virgínia Ocidental, EUA',
    portrait: '/src/assets/images/circle_katherine_johnson_1798086715610.jpg',
    portraitAlt:
      'Retrato editorial ilustrado de Katherine Johnson em sala iluminada conferindo cálculos de trajetória orbital no papel e no quadro',
    accentHex: '#6A3B9E',
    textClass: 'text-[var(--circle-katherine-text)]',
    bgTintClass: 'bg-[var(--circle-katherine-bg)]',
    borderTintClass: 'border-[var(--circle-katherine-border)]',
    likedToDo:
      'Fora dos cálculos espaciais, gostava muito de jogos de cartas — era uma jogadora dedicada de bridge —, tocava piano, cantava no coral e fazia questão de visitar escolas para incentivar jovens a continuar estudando.',
    professionalWork:
      'Entrou em 1953 no grupo de “computadoras humanas” do centro Langley (da NACA, que virou a NASA em 1958). Calculou a trajetória do voo de Alan Shepard (1961), conferiu à mão os cálculos da órbita de John Glenn (1962) a pedido do próprio astronauta e contribuiu para os cálculos de trajetória da missão Apollo 11 (1969).',
    inYourLife:
      'Aparece quando você gosta de jogos de estratégia, desconfia de conclusões apressadas e checa se os números e fatos fazem sentido antes de decidir.',
    sourcesLabel: 'NASA · Encyclopædia Britannica',
    matchInvitation:
      'Suas respostas lembram o olhar atento de Katherine: enxergar padrões com calma e conferir o essencial antes de sair no automático.',
    startingPoint:
      'Um bom começo em matemática e dados é partir de perguntas reais do dia a dia — planilhas simples, leitura de gráficos ou uma oficina gratuita para iniciantes.',
  },
  enedina: {
    id: 'enedina',
    index: '03',
    name: 'Enedina Marques',
    shortName: 'Enedina',
    area: 'Engenharia e processos',
    years: '1913–1981',
    place: 'Curitiba, Brasil',
    portrait: '/src/assets/images/circle_enedina_marques_1798086716261.jpg',
    portraitAlt:
      'Retrato editorial ilustrado de Enedina Alves Marques segurando plantas arquitetônicas e compasso diante de um vale verde e usina hidrelétrica',
    accentHex: '#8F5C00',
    textClass: 'text-[var(--circle-enedina-text)]',
    bgTintClass: 'bg-[var(--circle-enedina-bg)]',
    borderTintClass: 'border-[var(--circle-enedina-border)]',
    likedToDo:
      'Antes da engenharia, formou-se professora em 1931 e deu aulas em escolas do interior do Paraná. Apreciava literatura, cultura e gostava de se vestir com elegância fora dos canteiros de obra.',
    professionalWork:
      'Em 1945, formou-se em Engenharia Civil pela atual UFPR — tornando-se a primeira engenheira do Paraná e a primeira engenheira negra do Brasil. Atuou no Departamento Estadual de Águas e Energia Elétrica em obras como o Plano Hidrelétrico do Paraná, a Usina Capivari-Cachoeira (atual Parigot de Souza) e o Colégio Estadual do Paraná.',
    inYourLife:
      'Aparece quando você vê uma etapa travando toda semana, organiza um passo a passo para ninguém se perder ou gosta de tirar uma ideia do papel até ela funcionar.',
    sourcesLabel: 'UFPR · Crea-PR · Revista da ABPN',
    matchInvitation:
      'Suas respostas ecoam a força prática de Enedina: transformar problemas concretos em caminhos mais claros, viáveis e bem organizados.',
    startingPoint:
      'Você pode se aproximar de engenharia e processos olhando para organização de fluxos, gestão de projetos, agilidade ou melhorias no trabalho que você já faz.',
  },
  bertha: {
    id: 'bertha',
    index: '04',
    name: 'Bertha Lutz',
    shortName: 'Bertha',
    area: 'Ciência',
    years: '1894–1976',
    place: 'São Paulo e Rio de Janeiro, Brasil',
    portrait: '/src/assets/images/circle_bertha_lutz_1798086715882.jpg',
    portraitAlt:
      'Retrato editorial ilustrado de Bertha Lutz em gabinete do Museu Nacional observando espécies botânicas com lupa perto de janela para a floresta',
    accentHex: '#A62C67',
    textClass: 'text-[var(--circle-bertha-text)]',
    bgTintClass: 'bg-[var(--circle-bertha-bg)]',
    borderTintClass: 'border-[var(--circle-bertha-border)]',
    likedToDo:
      'Estudou música na tradicional Schola Cantorum, em Paris, enquanto cursava Ciências Naturais na Sorbonne (1918). Gostava de circular entre a curiosidade científica, a arte e a mobilização coletiva por direitos das mulheres.',
    professionalWork:
      'Em 1919, foi aprovada por concurso no Museu Nacional (Rio de Janeiro), onde construiu carreira internacional como zoóloga estudando anfíbios e chefiou o setor de Botânica. Também liderou a luta pelo voto feminino (conquistado no Código Eleitoral de 1932), foi deputada federal em 1936 e uma das poucas mulheres a assinar a Carta da ONU em 1945.',
    inYourLife:
      'Aparece quando você quer entender o porquê das coisas a fundo, observa detalhes da natureza ou da sociedade e acredita que conhecimento serve para melhorar a vida coletiva.',
    sourcesLabel: 'Museu Nacional (UFRJ) · Senado Federal · CNPq',
    matchInvitation:
      'Suas respostas conversam com a curiosidade inteira de Bertha: investigar como o mundo funciona sem se desligar do impacto que isso tem nas pessoas.',
    startingPoint:
      'Aproxima-se da ciência quem continua fazendo perguntas — começando por divulgação científica, encontros abertos, pesquisa aplicada ou redes de apoio acadêmico.',
  },
};

export const SWIPE_CARDS: SwipeCardItem[] = [
  {
    id: 's1',
    number: '01',
    circleId: 'ada',
    categoryLabel: 'Hobby · Criatividade',
    statement:
      'Quando pego uma receita, playlist ou tutorial, acabo misturando referências e inventando um jeito meu de fazer funcionar.',
    hint: 'Misturar repertório para criar algo novo também é pensar como tecnologia.',
    whisper: 'Isso lembra o círculo de Ada Lovelace — Tecnologia com imaginação.',
    bridgeNote:
      'Juntar elementos diferentes em uma nova combinação reflete a “ciência poética” de Ada.',
    resumePhrase:
      'Adaptação criativa de referências e ferramentas para resolver demandas do dia a dia com autonomia.',
  },
  {
    id: 's2',
    number: '02',
    circleId: 'katherine',
    categoryLabel: 'Hobby · Estratégia',
    statement:
      'Gosto de jogos de lógica, cartas ou quiz — e reparo padrões que passam batido para quem só joga no automático.',
    hint: 'Vale jogo de tabuleiro, sudoku, palavras cruzadas ou até enigma de série.',
    whisper: 'Isso lembra o círculo de Katherine Johnson — Matemática e dados.',
    bridgeNote:
      'Reconhecer sequências e probabilidades por diversão é um exercício direto de raciocínio analítico.',
    resumePhrase:
      'Raciocínio lógico e facilidade para identificar padrões, recorrências e pontos de atenção.',
  },
  {
    id: 's3',
    number: '03',
    circleId: 'enedina',
    categoryLabel: 'Rotina · Fluxo',
    statement:
      'Quando uma tarefa trava toda semana em casa ou no trabalho, reorganizo a ordem das etapas até fluir sem retrabalho.',
    hint: 'Mudar a sequência de uma entrega, uma escala ou até a organização da cozinha.',
    whisper: 'Isso lembra o círculo de Enedina Marques — Engenharia e processos.',
    bridgeNote:
      'Enxergar gargalos e simplificar o passo a passo é a essência de engenharia e melhoria de processos.',
    resumePhrase:
      'Identificação de gargalos na rotina e reorganização de fluxos para reduzir retrabalho.',
  },
  {
    id: 's4',
    number: '04',
    circleId: 'bertha',
    categoryLabel: 'Hobby · Curiosidade',
    statement:
      'Quando fico intrigada com um tema — plantas, saúde, comida ou natureza —, vou atrás de explicações de verdade, não só do resumo.',
    hint: 'Aquele momento em que uma dúvida pequena vira uma leitura inteira.',
    whisper: 'Isso lembra o círculo de Bertha Lutz — Ciência.',
    bridgeNote:
      'Investigar além da superfície é o mesmo impulso que move pesquisa e descoberta científica.',
    resumePhrase:
      'Investigação aprofundada de temas complexos com leitura crítica e busca por fontes confiáveis.',
  },
  {
    id: 's5',
    number: '05',
    circleId: 'ada',
    categoryLabel: 'Séries · Padrões',
    statement:
      'Me prendem séries de mistério ou ficção em que cada detalhe pequeno no começo se conecta como um código no final.',
    hint: 'Quando você pausa para ligar os pontos antes de o episódio revelar.',
    whisper: 'Isso lembra o círculo de Ada Lovelace — Tecnologia.',
    bridgeNote:
      'Acompanhar regras ocultas e conexões entre partes é a base de construir sistemas e soluções digitais.',
    resumePhrase:
      'Pensamento sistêmico para conectar detalhes pequenos e entender como diferentes partes se relacionam.',
  },
  {
    id: 's6',
    number: '06',
    circleId: 'katherine',
    categoryLabel: 'Rotina · Verificação',
    statement:
      'Antes de acreditar em uma notícia, dica ou preço na internet, costumo conferir os números e ver se a conta fecha.',
    hint: 'Conferir a fonte antes de compartilhar ou tomar uma decisão.',
    whisper: 'Isso lembra o círculo de Katherine Johnson — Matemática e dados.',
    bridgeNote:
      'Checar se o resultado faz sentido — exatamente como Katherine fez à mão em 1962 — é pensamento crítico com dados.',
    resumePhrase:
      'Checagem de consistência de dados e fontes para apoiar decisões baseadas em evidências.',
  },
  {
    id: 's7',
    number: '07',
    circleId: 'enedina',
    categoryLabel: 'Séries · Bastidores',
    statement:
      'Adoro vídeos e séries de bastidores, reformas ou organização — ver como um projeto sai do papel e vira realidade.',
    hint: 'Entender o tempo, os materiais e a ordem certa para dar certo.',
    whisper: 'Isso lembra o círculo de Enedina Marques — Engenharia e processos.',
    bridgeNote:
      'Planejar recursos e execução concreta é o coração de transformar grandes obras e projetos em realidade.',
    resumePhrase:
      'Planejamento prático de etapas, prazos e recursos para tirar projetos do papel.',
  },
  {
    id: 's8',
    number: '08',
    circleId: 'bertha',
    categoryLabel: 'Séries · Impacto',
    statement:
      'Gosto de documentários sobre natureza ou sociedade que mostram o porquê das coisas e como pequenas ações mudam o todo.',
    hint: 'Conectar conhecimento com cuidado real por pessoas e território.',
    whisper: 'Isso lembra o círculo de Bertha Lutz — Ciência.',
    bridgeNote:
      'Unir observação cuidadosa e impacto coletivo reflete a forma como Bertha olhava para a ciência e o país.',
    resumePhrase:
      'Visão analítica orientada a impacto social, conectando evidências a melhorias reais para pessoas.',
  },
];

export const COMMUNITIES: CommunityItem[] = [
  // Ada Lovelace — Tecnologia
  {
    id: 'programaria',
    name: 'PrograMaria',
    circleId: 'ada',
    formatLabel: 'Cursos introdutórios · Eventos',
    description:
      'Iniciativa brasileira dedicada a aproximar mulheres da tecnologia com linguagem acessível, conteúdos abertos e encontros como o PrograMaria Summit.',
    firstStepTip:
      'Leia um guia introdutório gratuito no site para explorar áreas de tecnologia sem pressão.',
    url: 'https://www.programaria.org/',
    domainLabel: 'programaria.org',
  },
  {
    id: 'womakerscode',
    name: 'WoMakersCode',
    circleId: 'ada',
    formatLabel: 'Mentorias · Bootcamps',
    description:
      'Organização sem fins lucrativos que conecta, mentora e capacita mulheres em tecnologia, com forte rede de apoio para quem está mudando de carreira.',
    firstStepTip:
      'Acompanhe as chamadas abertas de mentorias e oficinas online gratuitas.',
    url: 'https://womakerscode.org/',
    domainLabel: 'womakerscode.org',
  },
  {
    id: 'feministech',
    name: 'Feministech',
    circleId: 'ada',
    formatLabel: 'Coletivo · Conteúdo aberto',
    description:
      'Coletivo inclusivo que reúne mulheres e pessoas não-binárias para compartilhar aprendizados reais sobre tecnologia de um jeito leve e acolhedor.',
    firstStepTip:
      'Acompanhe as conversas e transmissões do coletivo para conhecer trajetórias reais.',
    url: 'https://feministech.com.br/',
    domainLabel: 'feministech.com.br',
  },
  // Katherine Johnson — Matemática e dados
  {
    id: 'pyladies',
    name: 'PyLadies Brasil',
    circleId: 'katherine',
    formatLabel: 'Capítulos locais · Oficinas',
    description:
      'Rede presente em diversas cidades brasileiras com rodas de conversa, oficinas práticas e eventos gratuitos voltados a quem começa em análise de dados e Python.',
    firstStepTip:
      'Procure o núcleo mais próximo da sua cidade ou participe de um encontro online aberto.',
    url: 'https://brasil.pyladies.com/',
    domainLabel: 'brasil.pyladies.com',
  },
  {
    id: 'rladies',
    name: 'R-Ladies',
    circleId: 'katherine',
    formatLabel: 'Meetups · Rede global',
    description:
      'Organização internacional com capítulos ativos no Brasil para incentivar a diversidade de gênero em estatística, ciência e visualização de dados.',
    firstStepTip:
      'Participe de uma conversa sobre visualização de dados — não é preciso saber programar para assistir.',
    url: 'https://rladies.org/',
    domainLabel: 'rladies.org',
  },
  {
    id: 'reprograma',
    name: '{reprograma}',
    circleId: 'katherine',
    formatLabel: 'Formação · Impacto social',
    description:
      'Iniciativa brasileira de impacto social que amplia a entrada de mulheres — com foco em diversidade — em desenvolvimento e análise de dados.',
    firstStepTip:
      'Cadastre-se para receber avisos de novos editais e trilhas introdutórias.',
    url: 'https://reprograma.com.br/',
    domainLabel: 'reprograma.com.br',
  },
  // Enedina Marques — Engenharia e processos
  {
    id: 'confea-mulher',
    name: 'Programa Mulher (Confea/Crea)',
    circleId: 'enedina',
    formatLabel: 'Rede nacional · Fóruns',
    description:
      'Iniciativa institucional voltada à valorização, ao diálogo e à visibilidade de mulheres nas engenharias, agronomia e geociências em todo o Brasil.',
    firstStepTip:
      'Confira a agenda de encontros regionais abertos para estudantes e profissionais.',
    url: 'https://www.confea.org.br/',
    domainLabel: 'confea.org.br',
  },
  {
    id: 'mulheres-de-produto',
    name: 'Mulheres de Produto',
    circleId: 'enedina',
    formatLabel: 'Comunidade · Podcast · Encontros',
    description:
      'Comunidade brasileira para mulheres interessadas em produto, operação e organização de processos — acolhendo quem vem de áreas variadas.',
    firstStepTip:
      'Ouça um episódio ou acompanhe uma conversa sobre transição de área e organização de fluxos.',
    url: 'https://mulheresdeproduto.com/',
    domainLabel: 'mulheresdeproduto.com',
  },
  {
    id: 'ladies-that-ux',
    name: 'Ladies That UX',
    circleId: 'enedina',
    formatLabel: 'Capítulos locais · Meetups',
    description:
      'Comunidade global com vários núcleos no Brasil focada em desenhar fluxos, experiências e soluções mais claras para a vida real.',
    firstStepTip:
      'Encontre o núcleo da sua cidade e acompanhe um encontro sobre desenho de serviços ou pesquisa.',
    url: 'https://ladiesthatux.com/',
    domainLabel: 'ladiesthatux.com',
  },
  // Bertha Lutz — Ciência
  {
    id: 'parent-in-science',
    name: 'Parent in Science',
    circleId: 'bertha',
    formatLabel: 'Movimento · Pesquisa · Apoio',
    description:
      'Movimento brasileiro criado por pesquisadoras que debate equidade na academia e promove mudanças reais em bolsas e políticas científicas no país.',
    firstStepTip:
      'Conheça os materiais e debates abertos sobre trajetórias reais na ciência brasileira.',
    url: 'https://www.parentinscience.com/',
    domainLabel: 'parentinscience.com',
  },
  {
    id: 'rbmc',
    name: 'Rede Brasileira de Mulheres Cientistas',
    circleId: 'bertha',
    formatLabel: 'Coalizão · Divulgação',
    description:
      'Rede nacional criada por pesquisadoras para fortalecer a presença, a voz e o diálogo de mulheres cientistas em diversas áreas do conhecimento.',
    firstStepTip:
      'Explore os artigos e iniciativas públicas da rede para descobrir áreas e referências.',
    url: 'https://mulherescientistas.org/',
    domainLabel: 'mulherescientistas.org',
  },
  {
    id: 'sbpc-ciencia-mulher',
    name: 'Ciência & Mulher (SBPC)',
    circleId: 'bertha',
    formatLabel: 'Portal · Histórias · Debates',
    description:
      'Canal da Sociedade Brasileira para o Progresso da Ciência dedicado a histórias de pesquisadoras, equidade de gênero e caminhos na pesquisa.',
    firstStepTip:
      'Leia a entrevista de uma cientista de uma área que despertou sua curiosidade.',
    url: 'https://sbpcnet.org.br/',
    domainLabel: 'sbpcnet.org.br',
  },
];

export const GENTLE_FIRST_STEPS: GentleActionItem[] = [
  {
    id: 'step-event',
    title: 'Participar de um encontro aberto só para ouvir',
    detail: 'Você não precisa falar, mostrar currículo nem saber termos técnicos na primeira visita.',
  },
  {
    id: 'step-story',
    title: 'Ler ou ouvir a história de alguém que veio de outra área',
    detail: 'Muitas mulheres em tecnologia, dados, engenharia e ciência começaram em áreas bem diferentes.',
  },
  {
    id: 'step-hobby',
    title: 'Notar um hobby ou hábito seu com novo olhar esta semana',
    detail: 'Perceber o que já desperta sua atenção costuma ser o primeiro sinal de um caminho possível.',
  },
];

export const OPPORTUNITY_KIND_LABELS: Record<OpportunityKind, string> = {
  curso: 'Curso',
  bolsa: 'Bolsa',
  bootcamp: 'Bootcamp',
  evento: 'Evento',
  mentoria: 'Mentoria',
};

export const CAREER_MOMENT_LABELS: Record<CareerMoment, string> = {
  inicio: 'Início de carreira',
  transicao: 'Transição de carreira',
  ambos: 'Início e transição',
};

export const OPPORTUNITIES: OpportunityItem[] = [
  // Ada Lovelace — Tecnologia
  {
    id: 'opp-laboratoria',
    title: 'Programas de capacitação e transição',
    organization: 'Laboratória',
    circleId: 'ada',
    kinds: ['bootcamp', 'mentoria'],
    moment: 'transicao',
    cadenceLabel: 'Turmas por edital',
    entryNote: 'Para mulheres maiores de 18 anos · Não exige formação prévia em tecnologia',
    description:
      'Formações intensivas voltadas a quem quer mudar de área ou retornar ao mercado, unindo prática técnica, acompanhamento humano e comunidade.',
    url: 'https://laboratoria.la/',
    domainLabel: 'laboratoria.la',
  },
  {
    id: 'opp-pretalab',
    title: 'Ciclos formativos em tecnologia e dados',
    organization: 'PretaLab',
    circleId: 'ada',
    kinds: ['curso', 'bolsa'],
    moment: 'ambos',
    cadenceLabel: 'Editais periódicos',
    entryNote: 'Voltado a mulheres negras e indígenas (cis e trans) · Gratuito',
    description:
      'Trilhas de introdução à programação, dados e autogestão criadas pelo Olabi para aproximar mais vozes da inovação e da tecnologia.',
    url: 'https://www.pretalab.com/',
    domainLabel: 'pretalab.com',
  },
  {
    id: 'opp-descodificadas',
    title: 'Jornada de desenvolvimento web e TI',
    organization: 'Programa Descodificadas',
    circleId: 'ada',
    kinds: ['bootcamp', 'curso'],
    moment: 'inicio',
    cadenceLabel: 'Turmas semestrais',
    entryNote: 'Aberto a mulheres e pessoas LGBTQIAPN+ · Aprendizado passo a passo',
    description:
      'Trilha prática semestral que incentiva a autonomia de quem está começando do zero em tecnologia e desenvolvimento web.',
    url: 'https://descodificadas.com.br/',
    domainLabel: 'descodificadas.com.br',
  },
  {
    id: 'opp-cloudgirls',
    title: 'Mentorias e encontros em tecnologia e nuvem',
    organization: 'Cloud Girls',
    circleId: 'ada',
    kinds: ['mentoria', 'evento'],
    moment: 'ambos',
    cadenceLabel: 'Encontros contínuos',
    entryNote: 'Espaço acolhedor para tirar dúvidas e ganhar direção de carreira',
    description:
      'Programas de mentoria, meetups e projetos educacionais pensados para recolocação, aperfeiçoamento e entrada no mercado tech.',
    url: 'https://www.cloudgirls.com.br/',
    domainLabel: 'cloudgirls.com.br',
  },
  // Katherine Johnson — Matemática e dados
  {
    id: 'opp-mulheres-em-dados',
    title: 'Trilhas gratuitas e desafios de portfólio',
    organization: 'Mulheres em Dados',
    circleId: 'katherine',
    kinds: ['curso', 'evento', 'mentoria'],
    moment: 'ambos',
    cadenceLabel: 'Fluxo contínuo',
    entryNote: 'SQL, visualização e análise · Inclui troca de vagas exclusivas na comunidade',
    description:
      'Aulas práticas gratuitas, meetups e desafios para montar portfólio mesmo sem experiência anterior formal na área de dados.',
    url: 'https://www.mulheresemdados.com.br/',
    domainLabel: 'mulheresemdados.com.br',
  },
  {
    id: 'opp-evg-enap',
    title: 'Cursos gratuitos com certificado',
    organization: 'Escola Virtual Gov (ENAP)',
    circleId: 'katherine',
    kinds: ['curso'],
    moment: 'ambos',
    cadenceLabel: 'Inscrições abertas o ano todo',
    entryNote: '100% online e gratuito · Comece no seu ritmo, sem processo seletivo',
    description:
      'Catálogo público com cursos sobre análise de informações, gestão, liderança e mercado de trabalho, com certificado imediato ao concluir.',
    url: 'https://www.escolavirtual.gov.br/',
    domainLabel: 'escolavirtual.gov.br',
  },
  {
    id: 'opp-fundacao-bradesco',
    title: 'Escola Virtual — fundamentos e dados',
    organization: 'Fundação Bradesco',
    circleId: 'katherine',
    kinds: ['curso'],
    moment: 'inicio',
    cadenceLabel: 'Inscrições abertas o ano todo',
    entryNote: 'Ideal para quem parte do zero · Gratuito e assíncrono',
    description:
      'Cursos introdutórios de lógica, planilhas, banco de dados e programação básica para construir confiança antes de avançar.',
    url: 'https://www.ev.org.br/',
    domainLabel: 'ev.org.br',
  },
  {
    id: 'opp-womakers-bolsas',
    title: 'Bolsas e bootcamps de dados e IA',
    organization: 'WoMakersCode',
    circleId: 'katherine',
    kinds: ['bolsa', 'bootcamp'],
    moment: 'transicao',
    cadenceLabel: 'Editais ao longo do ano',
    entryNote: 'Foco em mulheres · Muitos programas têm bolsas integrais',
    description:
      'Chamadas periódicas para bootcamps de análise de dados, ciência de dados e inteligência artificial em parceria com empresas.',
    url: 'https://womakerscode.org/',
    domainLabel: 'womakerscode.org',
  },
  // Enedina Marques — Engenharia e processos
  {
    id: 'opp-ieee-wie',
    title: 'Workshops técnicos e mentoria',
    organization: 'IEEE Women in Engineering (Brasil)',
    circleId: 'enedina',
    kinds: ['mentoria', 'evento'],
    moment: 'ambos',
    cadenceLabel: 'Agenda anual e local',
    entryNote: 'Aberto a estudantes e profissionais de engenharia e áreas técnicas',
    description:
      'Rede internacional com grupos brasileiros que promove oficinas práticas, conferências e mentoria entre mulheres na engenharia.',
    url: 'https://wie.ieee.org/',
    domainLabel: 'wie.ieee.org',
  },
  {
    id: 'opp-product-camp',
    title: 'Conferência e encontros regionais',
    organization: 'Product Camp Brasil',
    circleId: 'enedina',
    kinds: ['evento'],
    moment: 'transicao',
    cadenceLabel: 'Eventos anuais e regionais',
    entryNote: 'Excelente para conhecer quem trabalha com fluxos, operação e produto',
    description:
      'Um dos principais encontros da América Latina sobre gestão de produtos e soluções, com forte presença de redes femininas.',
    url: 'https://productcamp.com.br/',
    domainLabel: 'productcamp.com.br',
  },
  {
    id: 'opp-confea-agenda',
    title: 'Fóruns e encontros do Programa Mulher',
    organization: 'Sistema Confea/Crea',
    circleId: 'enedina',
    kinds: ['evento'],
    moment: 'ambos',
    cadenceLabel: 'Agenda regional',
    entryNote: 'Aproxima quem começa e quem já atua nas engenharias',
    description:
      'Encontros presenciais e online dedicados ao diálogo, à troca de trajetórias e ao fortalecimento de mulheres nas engenharias.',
    url: 'https://www.confea.org.br/',
    domainLabel: 'confea.org.br',
  },
  {
    id: 'opp-mdp-encontros',
    title: 'Encontros sobre processos e produto',
    organization: 'Mulheres de Produto',
    circleId: 'enedina',
    kinds: ['evento', 'mentoria'],
    moment: 'transicao',
    cadenceLabel: 'Encontros contínuos',
    entryNote: 'Acolhe quem vem de operações, atendimento, design ou comunicação',
    description:
      'Rodas de conversa, eventos e conteúdos para entender na prática como migrar e crescer em produto e organização de processos.',
    url: 'https://mulheresdeproduto.com/',
    domainLabel: 'mulheresdeproduto.com',
  },
  // Bertha Lutz — Ciência
  {
    id: 'opp-loreal-unesco',
    title: 'Bolsas Para Mulheres na Ciência',
    organization: 'ABC · UNESCO · L’Oréal Brasil',
    circleId: 'bertha',
    kinds: ['bolsa'],
    moment: 'ambos',
    cadenceLabel: 'Edital anual',
    entryNote: 'Pesquisadoras em ciências da vida, físicas, químicas e matemáticas',
    description:
      'Um dos programas mais tradicionais do Brasil de incentivo financeiro e visibilidade para projetos liderados por jovens cientistas.',
    url: 'https://www.abc.org.br/',
    domainLabel: 'abc.org.br',
  },
  {
    id: 'opp-fiocruz-mulheres',
    title: 'Mulheres e Meninas na Ciência',
    organization: 'Fiocruz',
    circleId: 'bertha',
    kinds: ['evento', 'bolsa'],
    moment: 'inicio',
    cadenceLabel: 'Chamadas sazonais',
    entryNote: 'Inclui ações em 11 de fevereiro e programas de imersão científica',
    description:
      'Seminários, chamadas públicas e vivências de laboratório voltadas a aproximar estudantes e jovens pesquisadoras da ciência.',
    url: 'https://www.fiocruz.br/',
    domainLabel: 'fiocruz.br',
  },
  {
    id: 'opp-parent-science',
    title: 'Simpósios e editais de equidade na ciência',
    organization: 'Parent in Science',
    circleId: 'bertha',
    kinds: ['evento', 'mentoria'],
    moment: 'ambos',
    cadenceLabel: 'Programação contínua',
    entryNote: 'Especialmente valioso para quem concilia pesquisa e vida familiar',
    description:
      'Eventos, publicações e ações que apoiam a permanência e o crescimento de mulheres e mães nas carreiras científicas.',
    url: 'https://www.parentinscience.com/',
    domainLabel: 'parentinscience.com',
  },
  {
    id: 'opp-sbpc',
    title: 'Reunião Anual e debates abertos',
    organization: 'SBPC — Ciência & Mulher',
    circleId: 'bertha',
    kinds: ['evento'],
    moment: 'ambos',
    cadenceLabel: 'Programação anual',
    entryNote: 'Ótimo ponto de partida para ouvir pesquisadoras de diferentes áreas',
    description:
      'Palestras, entrevistas e espaço de divulgação científica com foco em equidade de gênero e caminhos possíveis na pesquisa.',
    url: 'https://sbpcnet.org.br/',
    domainLabel: 'sbpcnet.org.br',
  },
];
