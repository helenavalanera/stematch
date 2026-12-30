import type { CircleId } from './cards.ts';

export interface Salary {
  low: number;
  middle: number;
  high: number;
  /** O que a fonte informa no meio da faixa. */
  middleLabel: 'média' | 'mediana';
  /** Nome da ocupação na fonte, que nem sempre é igual ao do cargo. */
  occupation: string;
  basis: string;
  url: string;
  /** Contratações para cada saída em 12 meses. Acima de 1, o cargo contrata mais do que demite. */
  hiring?: number;
}

export interface Career {
  /** Também é o endereço da página: /carreiras/engenheira-mecanica/ */
  id: string;
  circleId: CircleId;
  title: string;
  /** Um lugar inesperado onde esse trabalho aparece. */
  hook: string;
  whatSheDoes: string;
  places: string[];
  howToStart: string[];
  /** Termos para buscar vagas. */
  searchTerms: string[];
  salary: Salary;
  example?: { name: string; text: string; url: string };
}

/** Portal Salário: admissões e desligamentos com carteira assinada, consultado em 30/12/2026. */
const caged = (low: number, middle: number, high: number, occupation: string, people: string, page: string, hiring: number): Salary => ({
  low,
  middle,
  high,
  middleLabel: 'média',
  occupation,
  basis: `${people} contratações e saídas com carteira assinada em 12 meses. Consulta em 30/12/2026.`,
  url: `https://www.salario.com.br/profissao/${page}/`,
  hiring,
});

export const CAREERS: Career[] = [
  {
    id: 'desenvolvedora-de-aplicativos',
    circleId: 'ada',
    title: 'Desenvolvedora de aplicativos',
    hook: 'O app que você abriu hoje',
    whatSheDoes: 'Transforma uma ideia em algo que funciona na tela: escreve, testa e melhora o programa com a equipe.',
    places: ['Saúde', 'Moda', 'Jogos', 'Efeitos digitais no cinema'],
    howToStart: ['Faça um curso introdutório gratuito e monte um projeto pequeno, seu.', 'Publique o que fez: portfólio conta muito, e o diploma nem sempre é exigido.', 'Procure por estágio, vaga júnior ou turma de formação para mulheres.'],
    searchTerms: ['desenvolvedora júnior', 'estágio desenvolvimento'],
    salary: caged(5537, 8487.62, 15000, 'Analista de desenvolvimento de sistemas', '131.563', 'analista-de-desenvolvimento-de-sistemas-cbo-212405', 1.05),
    example: { name: 'Tatiane Leite', text: 'estudou engenharia da computação na Unicamp e foi trabalhar na pós-produção de filmes como O Rei Leão e Capitã Marvel.', url: 'https://www.meioemensagem.com.br/midia/a-brasileira-por-tras-dos-efeitos-especiais-de-hollywood' },
  },
  {
    id: 'designer-de-produto',
    circleId: 'ada',
    title: 'Designer de produto',
    hook: 'O botão que está no lugar certo',
    whatSheDoes: 'Conversa com quem usa, entende o que atrapalha e desenha telas e serviços mais fáceis. Não precisa programar.',
    places: ['Bancos', 'Educação', 'Serviços públicos', 'Lojas on-line'],
    howToStart: ['Escolha um app que te irrita e redesenhe uma tela.', 'Mostre no portfólio o problema, o que testou e o que mudou.', 'Experiência com atendimento, moda ou comunicação ajuda: conte isso.'],
    searchTerms: ['product designer júnior', 'UX designer júnior'],
    salary: caged(3395, 6663.91, 13000, 'Desenhista industrial de produto', '2.556', 'desenhista-industrial-de-produto-designer-de-produto-cbo-262420', 0.93),
  },
  {
    id: 'analista-de-seguranca-digital',
    circleId: 'ada',
    title: 'Analista de segurança digital',
    hook: 'O golpe que não chegou até você',
    whatSheDoes: 'Procura falhas antes de quem quer se aproveitar delas e ensina as pessoas a se protegerem.',
    places: ['Hospitais', 'Bancos', 'Jogos on-line', 'Investigação de fraudes'],
    howToStart: ['Comece por redes e sistemas em um curso introdutório.', 'Pratique em ambientes feitos para treino, nunca em sistemas dos outros.', 'Busque vagas de suporte ou monitoramento, que costumam ser a porta de entrada.'],
    searchTerms: ['segurança da informação júnior', 'estágio segurança da informação'],
    salary: caged(5790.9, 9359.23, 16891.9, 'Administrador em segurança da informação', '8.772', 'administrador-em-seguranca-da-informacao-cbo-212320', 1.08),
  },
  {
    id: 'engenheira-mecanica',
    circleId: 'enedina',
    title: 'Engenheira mecânica',
    hook: 'Efeitos práticos de cinema e Fórmula 1',
    whatSheDoes: 'Projeta e testa coisas que se movem: do boneco mecânico de um filme ao carro que precisa aguentar uma corrida.',
    places: ['Automobilismo', 'Cinema e parques', 'Próteses', 'Energia'],
    howToStart: ['A profissão pede graduação em engenharia e registro no Crea.', 'Na faculdade, entre em um projeto de equipe, como os de carro de corrida estudantil.', 'O curso técnico em mecânica é um caminho mais curto para começar.'],
    searchTerms: ['engenheira mecânica júnior', 'estágio engenharia mecânica'],
    salary: caged(10228.81, 11954.44, 17500, 'Engenheiro mecânico', '6.653', 'engenheiro-mecanico-cbo-214405', 1.01),
    example: { name: 'Rachel Loh', text: 'trabalhou com a equipe Toyota de Fórmula 1 nas corridas de Interlagos e depois comandou o trabalho técnico de uma equipe de GT.', url: 'https://www.jb.com.br/esportes/noticias/2011/11/01/ex-engenheira-da-toyota-brasileira-batalha-para-voltar-a-f1.html' },
  },
  {
    id: 'engenheira-civil',
    circleId: 'enedina',
    title: 'Engenheira civil',
    hook: 'O palco que segura o show inteiro',
    whatSheDoes: 'Calcula e acompanha estruturas para que fiquem de pé, com segurança e dentro do orçamento.',
    places: ['Palcos e estádios', 'Reformas', 'Pontes', 'Moradia popular'],
    howToStart: ['A profissão pede graduação em engenharia e registro no Crea.', 'Acompanhe uma obra ou reforma de perto e registre as etapas.', 'O curso técnico em edificações permite entrar na área antes da graduação.'],
    searchTerms: ['engenheira civil júnior', 'estágio engenharia civil'],
    salary: caged(7195.16, 9901.57, 15455, 'Engenheiro civil', '25.222', 'engenheiro-civil-cbo-214205', 0.94),
  },
  {
    id: 'engenheira-de-producao',
    circleId: 'enedina',
    title: 'Engenheira de produção',
    hook: 'O festival que começa na hora',
    whatSheDoes: 'Organiza pessoas, materiais e tempo para o trabalho sair melhor, sem desperdício.',
    places: ['Eventos', 'Hospitais', 'Moda', 'Entregas'],
    howToStart: ['A profissão pede graduação em engenharia e registro no Crea.', 'Mapeie um processo do seu dia ou trabalho e mostre o que melhorou.', 'Vagas de processos e logística também recebem quem vem de outras áreas.'],
    searchTerms: ['engenharia de produção júnior', 'analista de processos júnior'],
    salary: caged(9381.45, 11579.89, 16959.7, 'Engenheiro de produção', '8.962', 'engenheiro-de-producao-cbo-214905', 0.93),
  },
  {
    id: 'engenheira-de-telecomunicacoes',
    circleId: 'enedina',
    title: 'Engenheira de telecomunicações',
    hook: 'O sinal que chega no seu celular',
    whatSheDoes: 'Planeja e mantém as redes que levam ligação, internet e vídeo de um lugar a outro: antenas, cabos e satélites.',
    places: ['Operadoras de celular', 'Satélites', 'Televisão e streaming', 'Internet em cidades pequenas'],
    howToStart: ['A profissão pede graduação em engenharia e registro no Crea.', 'O curso técnico em telecomunicações ou redes é um caminho mais curto para começar.', 'Procure estágio em operadoras: algumas têm programas só para mulheres.'],
    searchTerms: ['engenheira de telecomunicações júnior', 'estágio telecomunicações'],
    salary: caged(9549.3, 11622.05, 16971.5, 'Engenheiro de telecomunicações', '374', 'engenheiro-de-telecomunicacoes-cbo-214340', 0.51),
  },
  {
    id: 'analista-de-dados',
    circleId: 'katherine',
    title: 'Analista de dados',
    hook: 'A estratégia por trás da corrida',
    whatSheDoes: 'Junta números espalhados, encontra o que eles contam e explica para quem precisa decidir.',
    places: ['Esporte', 'Música e streaming', 'Saúde', 'Varejo'],
    howToStart: ['Comece por planilhas: muita coisa se resolve ali.', 'Analise um assunto de que você gosta com dados públicos e publique.', 'Depois, aprenda SQL, a linguagem usada para consultar bancos de dados.'],
    searchTerms: ['analista de dados júnior', 'estágio análise de dados'],
    salary: { low: 4000, middle: 5000, high: 6500, middleLabel: 'mediana', occupation: 'Analista de dados', basis: 'Faixa em que está a maioria das vagas anunciadas no Empregos.com.br. Consulta em 30/12/2026.', url: 'https://www.empregos.com.br/salario/analista-de-dados' },
    example: { name: 'Laís Campelo', text: 'saiu de Salvador e foi trabalhar com software e dados na equipe Jaguar da Fórmula E.', url: 'https://www.band.com.br/esportes/automobilismo/formula-e/noticias/brasileira-questionou-proprias-habilidades-antes-de-ser-contratada-na-formula-e-16674646' },
  },
  {
    id: 'estatistica',
    circleId: 'katherine',
    title: 'Estatística',
    hook: 'O quanto dá para confiar na pesquisa',
    whatSheDoes: 'Planeja pesquisas e mede incertezas: diz o que os dados mostram e o que ainda não dá para afirmar.',
    places: ['Pesquisas de opinião', 'Testes de remédios', 'Futebol', 'Seguros'],
    howToStart: ['A profissão pede graduação em Estatística e registro no conselho regional.', 'Treine com os números de um jogo, de uma novela ou da sua cidade.', 'Cursos de R ou Python ajudam a entrar em estágios de dados.'],
    searchTerms: ['estatística júnior', 'estágio estatística'],
    salary: caged(5695.48, 8876.73, 16119.84, 'Estatístico', '1.660', 'estatistico-cbo-211205', 1.15),
  },
  {
    id: 'analista-de-geoprocessamento',
    circleId: 'katherine',
    title: 'Analista de geoprocessamento',
    hook: 'O mapa que mostra onde vai alagar',
    whatSheDoes: 'Cruza mapas, satélites e dados para mostrar o que acontece em cada lugar.',
    places: ['Clima', 'Aplicativos de rota', 'Agricultura', 'Planejamento de cidades'],
    howToStart: ['Muita gente chega por Geografia, Engenharia ou Ciências Ambientais.', 'Baixe o QGIS, programa gratuito de mapas, e mapeie o seu bairro.', 'Guarde os mapas prontos: eles são o seu portfólio.'],
    searchTerms: ['geoprocessamento', 'estágio geoprocessamento'],
    salary: caged(4124.35, 6605.01, 11520, 'Geógrafo', '337', 'geografo-cbo-251305', 1.29),
  },
  {
    id: 'fisica-medica',
    circleId: 'katherine',
    title: 'Física médica',
    hook: 'O raio-x que você fez',
    whatSheDoes: 'Testa os aparelhos de imagem e de radioterapia e controla a radiação, para o exame sair nítido e com a menor dose possível.',
    places: ['Hospitais', 'Clínicas de imagem', 'Radioterapia', 'Pesquisa'],
    howToStart: ['Entre por Física ou por Física Médica, que já existe como graduação.', 'Depois da faculdade, a residência em física médica forma especialistas dentro do hospital.', 'A Associação Brasileira de Física Médica aplica a prova do título de especialista.'],
    searchTerms: ['física médica', 'estágio física médica'],
    salary: caged(5354.4, 10576.62, 20042.4, 'Físico (medicina)', '83', 'fisico-medicina-cbo-213150', 1.24),
    example: { name: 'Gabriela Reis dos Santos de Jesus', text: 'se formou na primeira turma de Física Médica da Unesp e trabalha com a modernização da radioterapia.', url: 'https://www.band.com.br/saude/como-a-evolucao-da-fisica-medica-esta-transformando-a-radioterapia' },
  },
  {
    id: 'pesquisadora',
    circleId: 'bertha',
    title: 'Pesquisadora',
    hook: 'A resposta que ninguém tinha ainda',
    whatSheDoes: 'Faz uma pergunta, testa hipóteses e divide o que descobriu, em laboratório, em campo ou no computador.',
    places: ['Florestas', 'Universidades', 'Museus', 'Indústria de cosméticos'],
    howToStart: ['Na graduação, procure uma bolsa de iniciação científica.', 'Escreva para o grupo de pesquisa que estuda o tema de que você gosta.', 'Mestrado e doutorado costumam ser pagos com bolsa, que não segue esta faixa salarial.'],
    searchTerms: ['pesquisadora júnior', 'iniciação científica'],
    salary: caged(4687.73, 6872.67, 13000, 'Pesquisador em biologia ambiental', '268', 'pesquisador-em-biologia-ambiental-cbo-203005', 1.31),
  },
  {
    id: 'biotecnologista',
    circleId: 'bertha',
    title: 'Biotecnologista',
    hook: 'O creme, o queijo e a vacina',
    whatSheDoes: 'Usa seres vivos e suas partes, como células e enzimas, para criar produtos.',
    places: ['Cosméticos', 'Alimentos', 'Vacinas', 'Tecidos'],
    howToStart: ['Entre por Biotecnologia, Biologia, Farmácia ou Química.', 'O curso técnico em biotecnologia ou química abre a porta do laboratório.', 'Procure estágio em controle de qualidade.'],
    searchTerms: ['biotecnologia', 'estágio laboratório'],
    salary: caged(4547.73, 6678.77, 11373.8, 'Biotecnologista', '230', 'biotecnologista-cbo-201110', 1.09),
  },
  {
    id: 'biologa-ambiental',
    circleId: 'bertha',
    title: 'Bióloga ambiental',
    hook: 'O mergulho que vira relatório',
    whatSheDoes: 'Observa bichos, plantas e água para proteger ambientes e orientar obras e políticas.',
    places: ['Oceanos', 'Parques', 'Documentários', 'Consultoria ambiental'],
    howToStart: ['A profissão pede graduação em Ciências Biológicas e registro no CRBio.', 'Participe de um projeto de ciência cidadã, que aceita quem ainda não é cientista.', 'Voluntariado em parques e ONGs conta como experiência de campo.'],
    searchTerms: ['bióloga', 'estágio meio ambiente'],
    salary: caged(3296.45, 4518.59, 7521, 'Biólogo', '3.112', 'biologo-cbo-221105', 0.88),
  },
];

export const careersOf = (circleId: CircleId) => CAREERS.filter((career) => career.circleId === circleId);
