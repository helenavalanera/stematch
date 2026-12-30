import { todayInBrasilia } from '../lib/dates.ts';
import type { CircleId } from './cards.ts';
import type { Moment } from './profileOptions.ts';

export const KINDS = {
  job: 'Vagas',
  freelance: 'Freelas',
  scholarship: 'Bolsas',
  abroad: 'Estudar fora',
  course: 'Cursos, mentorias e eventos',
};

export type Kind = keyof typeof KINDS;

/** O que aparece na etiqueta. Mentoria, evento e projeto ficam no grupo dos cursos, mas têm nome e cor próprios. */
export type Tag = Kind | 'mentoring' | 'event' | 'project';

export interface Opportunity {
  kind: Kind;
  /** Só quando a etiqueta é diferente do grupo. */
  tag?: Tag;
  title: string;
  organization: string;
  description: string;
  circleIds: CircleId[];
  /** Momentos para os quais ela mais serve. Sem isso, serve para todos. */
  moments?: Moment[];
  /** Último dia de inscrição (AAAA-MM-DD). Depois dele, some do site. */
  deadline?: string;
  url: string;
  /** Só quando a conferência foi em outra página. */
  sourceUrl?: string;
  inEnglish?: boolean;
}

/** Mude esta data sempre que conferir a lista. */
export const CHECKED_ON = '2026-12-24';

const ALL: CircleId[] = ['ada', 'bertha', 'enedina', 'katherine'];

/** Curadoria manual. */
export const OPPORTUNITIES: Opportunity[] = [
  { kind: 'job', title: 'Trainee Quest_ 2027', organization: 'Motiva', description: '26 vagas em SP, MG e SC, com meta de metade para mulheres. Pede formação em Engenharia, Tecnologia ou Negócios e três anos de experiência.', circleIds: ['enedina', 'ada'], moments: ['growing'], deadline: '2027-01-12', url: 'https://www.motiva.com.br/noticias/motiva-trainee-quest-2027-inscricoes-abertas-salario-10-mil/' },
  { kind: 'job', title: 'Programa de estágio', organization: 'ENGIE e TAG', description: 'Tem área de tecnologia, dados e inovação, em 10 estados. Para quem conclui o curso entre julho de 2028 e julho de 2029. Aberto a todas as pessoas.', circleIds: ['katherine', 'ada', 'enedina'], moments: ['first'], deadline: '2027-01-22', url: 'https://estagioengietag.eureca.me/', sourceUrl: 'https://casado.dev/carreira/estagio-engie-tag-tecnologia-dados-inscricoes' },
  { kind: 'job', title: 'Estágio Elas Fazem STEM', organization: 'TIM', description: 'Exclusivo para mulheres, no Rio de Janeiro. A vaga divulgada é para estudantes de Engenharia de Telecomunicações.', circleIds: ['enedina', 'ada'], moments: ['first'], deadline: '2027-02-19', url: 'https://programadeestagiostem.gupy.io/', sourceUrl: 'https://www.estagiotrainee.com/post/programa-estagio-tim-elas-fazem-stem-2026' },
  { kind: 'job', title: 'Mural de estágios', organization: 'CIEE', description: 'Vagas de estágio e aprendizagem em todo o país, com busca por curso e cidade.', circleIds: ALL, moments: ['first'], url: 'https://web.ciee.org.br/' },
  { kind: 'job', title: 'Mural de estágios', organization: 'Nube', description: 'Estágio e aprendizagem para quem está estudando.', circleIds: ALL, moments: ['first'], url: 'https://www.nube.com.br/' },

  { kind: 'freelance', title: 'Projetos publicados por clientes', organization: '99Freelas', description: 'Site brasileiro de projetos avulsos. Combine tudo por lá e desconfie de quem pede pagamento antes.', circleIds: ALL, url: 'https://www.99freelas.com.br/projects' },
  { kind: 'freelance', title: 'Projetos na América Latina', organization: 'Workana', description: 'Projetos avulsos em português e espanhol. A plataforma cobra comissão: leia as regras antes.', circleIds: ['ada', 'katherine', 'enedina'], url: 'https://www.workana.com/' },

  { kind: 'scholarship', title: 'Bolsas de pesquisa abertas', organization: 'FAPESP', description: 'Mural de seleções de iniciação científica, mestrado, doutorado e treinamento técnico, quase todas em São Paulo.', circleIds: ALL, url: 'https://oportunidades.fapesp.br/' },
  { kind: 'scholarship', title: 'Iniciação científica 2027/2028', organization: 'UEA, no Amazonas', description: 'Para participar de pesquisa na universidade. Inscrições a partir de 3 de fevereiro.', circleIds: ALL, moments: ['first'], deadline: '2027-03-29', url: 'https://uea.edu.br/index.php/2026/12/22/uea-divulga-edital-de-iniciacao-cientifica-e-tecnologica-2027-2028/' },
  { kind: 'scholarship', title: 'Para Mulheres na Ciência', organization: 'L’Oréal, UNESCO e ABC', description: 'Prêmio com bolsa para pesquisadoras. Acompanhe o próximo edital no site da Academia Brasileira de Ciências.', circleIds: ['bertha', 'katherine'], moments: ['growing'], url: 'https://www.abc.org.br/' },

  { kind: 'abroad', title: 'Mestrado no Reino Unido', organization: 'British Council, Women in STEM', description: 'Bolsa integral só para mulheres. As inscrições de 2026 já encerraram, e não encontramos data para 2027.', circleIds: ALL, moments: ['growing', 'switch'], url: 'https://americas.britishcouncil.org/pt/atuais-programas-de-trabalho/wis-2026' },
  { kind: 'abroad', title: 'Mestrados Erasmus Mundus', organization: 'União Europeia', description: 'Catálogo de mestrados feitos em mais de um país, com opção de bolsa. Cada curso tem o próprio prazo.', circleIds: ALL, url: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en', inEnglish: true },
  { kind: 'abroad', title: 'Pesquisa na Europa', organization: 'EURAXESS', description: 'Vagas e bolsas para pesquisadoras da América Latina.', circleIds: ['bertha', 'katherine'], moments: ['growing'], url: 'https://euraxess.ec.europa.eu/worldwide/lac', inEnglish: true },
  { kind: 'abroad', title: 'Guia de bolsas e provas', organization: 'Estudar Fora', description: 'Portal da Fundação Estudar com bolsas, testes de inglês e passo a passo da candidatura.', circleIds: ALL, url: 'https://www.estudarfora.org.br/' },
  { kind: 'abroad', title: 'Buscador de bolsas', organization: 'Partiu Intercâmbio', description: 'Procure por país e nível de estudo. Confirme cada prazo no site oficial.', circleIds: ALL, url: 'https://partiuintercambio.org/bolsas-de-estudo/' },

  { kind: 'course', title: 'Programas de transição', organization: 'Laboratória', description: 'Formação para mulheres que querem mudar de área. O site anuncia novas turmas em 2027.', circleIds: ['ada'], moments: ['switch', 'return', 'first'], url: 'https://laboratoria.la/' },
  { kind: 'course', title: 'Ciclos formativos', organization: 'PretaLab', description: 'Tecnologia para mulheres negras e indígenas.', circleIds: ['ada', 'katherine'], url: 'https://www.pretalab.com/formacao' },
  { kind: 'course', title: 'Cursos gratuitos', organization: 'WoMakersCode', description: 'Programação, dados e nuvem, do começo.', circleIds: ['ada', 'katherine'], url: 'https://www.womakerscode.org/programas' },
  { kind: 'course', title: 'Desenvolvimento web', organization: 'Descodificadas', description: 'Trilha prática para quem começa do zero.', circleIds: ['ada'], url: 'https://descodificadas.com.br/' },
  { kind: 'course', title: 'Turmas de programação', organization: '{reprograma}', description: 'Formação gratuita para mulheres. Veja quando abre a próxima.', circleIds: ['ada', 'katherine'], moments: ['switch', 'return', 'first'], url: 'https://reprograma.com.br/para-candidatas/' },
  { kind: 'course', title: 'Lições e desafios de dados', organization: 'Kaggle', description: 'Aulas curtas para praticar e montar portfólio.', circleIds: ['katherine'], url: 'https://www.kaggle.com/learn', inEnglish: true },
  { kind: 'course', title: 'Excel, projetos e IA', organization: 'Fundação Bradesco', description: 'Cursos introdutórios, gratuitos e on-line.', circleIds: ['katherine', 'enedina'], url: 'https://www.ev.org.br/cursos' },
  { kind: 'course', title: 'Cursos on-line gratuitos', organization: 'Escola Virtual Gov (Enap)', description: 'Análise de informações e gestão, no seu ritmo.', circleIds: ['katherine', 'enedina', 'bertha'], url: 'https://www.escolavirtual.gov.br/' },
  { kind: 'course', tag: 'mentoring', title: 'Mentoria gratuita', organization: 'Mulheres de Produto', description: 'Para crescer, mudar de área ou começar. O último ciclo de 2026 encerrou: acompanhe o próximo.', circleIds: ['enedina', 'ada'], moments: ['switch', 'growing', 'return'], url: 'https://www.mulheresdeproduto.com/mentoria' },
  { kind: 'course', tag: 'project', title: 'Programas estudantis', organization: 'SAE Brasil', description: 'Equipes universitárias projetam veículos e competem entre si.', circleIds: ['enedina'], moments: ['first'], url: 'https://saebrasil.org.br/programas-estudantis/' },
  { kind: 'course', tag: 'project', title: 'Ciência cidadã', organization: 'Zooniverse', description: 'Ajude em pesquisas de verdade, sem formação na área.', circleIds: ['bertha'], url: 'https://www.zooniverse.org/projects', inEnglish: true },
  { kind: 'course', tag: 'event', title: 'Simpósios e editais', organization: 'Parent in Science', description: 'Apoio a mães na carreira científica.', circleIds: ['bertha'], url: 'https://www.parentinscience.com/' },
];

interface Filter {
  circleIds: CircleId[];
  moment?: Moment;
  today?: string;
}

export const suitsMoment = (item: Opportunity, moment?: Moment) => moment !== undefined && item.moments?.includes(moment) === true;

/** Oportunidades abertas: primeiro as do momento dela, depois as que encerram antes. */
export function openOpportunities(kind: Kind, { circleIds, moment, today = todayInBrasilia() }: Filter): Opportunity[] {
  return OPPORTUNITIES.filter(
    (item) => item.kind === kind && (!item.deadline || item.deadline >= today) && item.circleIds.some((id) => circleIds.includes(id)),
  ).sort(
    (a, b) =>
      Number(suitsMoment(b, moment)) - Number(suitsMoment(a, moment)) ||
      (a.deadline ?? '9999').localeCompare(b.deadline ?? '9999'),
  );
}
