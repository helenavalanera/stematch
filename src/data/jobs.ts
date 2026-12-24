import { todayInBrasilia } from '../lib/dates.ts';
import type { CircleId } from './cards.ts';

export interface Job {
  title: string;
  company: string;
  description: string;
  circleIds: CircleId[];
  /** Último dia de inscrição (AAAA-MM-DD). Depois dele, a vaga some do site. */
  deadline: string;
  applyUrl: string;
  /** Onde as informações foram conferidas. */
  sourceUrl: string;
}

/** Curadoria manual, conferida em 24/12/2026. */
const JOBS: Job[] = [
  {
    title: 'Trainee Quest_ 2027',
    company: 'Motiva',
    description: '26 vagas em SP, MG e SC, com meta de metade para mulheres. Pede formação em Engenharia, Tecnologia ou Negócios e três anos de experiência.',
    circleIds: ['enedina', 'ada'],
    deadline: '2027-01-12',
    applyUrl: 'https://www.motiva.com.br/noticias/motiva-trainee-quest-2027-inscricoes-abertas-salario-10-mil/',
    sourceUrl: 'https://www.motiva.com.br/noticias/motiva-trainee-quest-2027-inscricoes-abertas-salario-10-mil/',
  },
  {
    title: 'Programa de estágio',
    company: 'ENGIE e TAG',
    description: 'Tem área de tecnologia, dados e inovação, em 10 estados. Para quem conclui o curso entre julho de 2028 e julho de 2029. Aberto a todas as pessoas.',
    circleIds: ['katherine', 'ada', 'enedina'],
    deadline: '2027-01-22',
    applyUrl: 'https://estagioengietag.eureca.me/',
    sourceUrl: 'https://casado.dev/carreira/estagio-engie-tag-tecnologia-dados-inscricoes',
  },
  {
    title: 'Estágio Elas Fazem STEM',
    company: 'TIM',
    description: 'Exclusivo para mulheres, no Rio de Janeiro. A vaga divulgada é para estudantes de Engenharia de Telecomunicações.',
    circleIds: ['enedina', 'ada'],
    deadline: '2027-02-19',
    applyUrl: 'https://programadeestagiostem.gupy.io/',
    sourceUrl: 'https://www.estagiotrainee.com/post/programa-estagio-tim-elas-fazem-stem-2026',
  },
];

/** Vagas com inscrição aberta, da que encerra primeiro para a última. */
export function openJobs(circleIds: CircleId[], today = todayInBrasilia()): Job[] {
  return JOBS.filter((job) => job.deadline >= today && job.circleIds.some((id) => circleIds.includes(id))).sort(
    (a, b) => a.deadline.localeCompare(b.deadline),
  );
}
