import ada from '../assets/ada.webp';
import bertha from '../assets/bertha.webp';
import enedina from '../assets/enedina.webp';
import katherine from '../assets/katherine.webp';
import type { CircleId } from './cards.ts';

export interface Circle {
  id: CircleId;
  name: string;
  firstName: string;
  area: string;
  years: string;
  place: string;
  portrait: string;
  portraitAlt: string;
  photoCredit: string;
  /** O que ela gostava ou fazia no dia a dia. Completa a frase que começa com o nome dela. */
  everyday: string;
  /** O que ela construiu depois. */
  work: string;
  sources: { label: string; url: string }[];
}

export const CIRCLES: Record<CircleId, Circle> = {
  ada: {
    id: 'ada',
    name: 'Ada Lovelace',
    firstName: 'Ada',
    area: 'Tecnologia',
    years: '1815 a 1852',
    place: 'Inglaterra',
    portrait: ada,
    portraitAlt: 'Pintura de Ada Lovelace com cabelo preso, flores e véu de renda',
    photoCredit: 'Aquarela de cerca de 1840, atribuída a Alfred Edward Chalon',
    everyday: 'desenhava uma máquina de voar aos 12 anos.',
    work: 'Em 1843, publicou notas que mostravam como uma máquina poderia calcular números em sequência. Muita gente considera esse o primeiro programa de computador.',
    sources: [
      { label: 'History', url: 'https://www.history.com/articles/10-things-you-may-not-know-about-ada-lovelace' },
      { label: 'National Geographic', url: 'https://www.nationalgeographic.com/history/history-magazine/article/this-countess-of-computing-wrote-the-first-computer-program' },
    ],
  },
  bertha: {
    id: 'bertha',
    name: 'Bertha Lutz',
    firstName: 'Bertha',
    area: 'Ciência',
    years: '1894 a 1976',
    place: 'Brasil',
    portrait: bertha,
    portraitAlt: 'Fotografia de Bertha Lutz ao lado de um microscópio',
    photoCredit: 'Autoria da fotografia não identificada',
    everyday: 'juntava besouros, formigas e borboletas na infância.',
    work: 'Entrou por concurso no Museu Nacional em 1919 e se dedicou ao estudo de anfíbios. Em 1945, foi uma das quatro mulheres a assinar a Carta da ONU.',
    sources: [
      { label: 'Karen Sacconi, Editora Patuá', url: 'https://editorapatua.com.br/bertha-lutz-dos-anos-de-formacao-a-conquista-do-voto-de-karen-sacconi/p' },
      { label: 'ONU Brasil', url: 'https://brasil.un.org/pt-br/node/74852' },
    ],
  },
  enedina: {
    id: 'enedina',
    name: 'Enedina Marques',
    firstName: 'Enedina',
    area: 'Engenharia e processos',
    years: '1913 a 1981',
    place: 'Brasil',
    portrait: enedina,
    portraitAlt: 'Fotografia de Enedina Marques, mulher negra de paletó escuro e camisa clara',
    photoCredit: 'Autoria da fotografia não identificada',
    everyday: 'dava aulas no interior do Paraná e estudava à noite.',
    work: 'Em 1945, tornou-se a primeira engenheira negra do Brasil, única mulher da turma. Depois, trabalhou no Plano Hidrelétrico do Paraná.',
    sources: [
      { label: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/educacao/noticia/2023-01/primeira-engenheira-negra-do-brasil-completaria-hoje-110-anos' },
      { label: 'Unifesp', url: 'https://cienciaecientistas.unifesp.br/cientistas/enedina-alves-marques' },
    ],
  },
  katherine: {
    id: 'katherine',
    name: 'Katherine Johnson',
    firstName: 'Katherine',
    area: 'Matemática e dados',
    years: '1918 a 2020',
    place: 'Estados Unidos',
    portrait: katherine,
    portraitAlt: 'Fotografia de Katherine Johnson, mulher negra de óculos e blusa listrada',
    photoCredit: 'Fotografia: NASA',
    everyday: 'jogava cartas e cantava no coral da igreja.',
    work: 'Na NASA, calculou a trajetória do primeiro voo espacial tripulado dos Estados Unidos. Em 1962, o astronauta John Glenn pediu que ela conferisse as contas antes de decolar.',
    sources: [
      { label: 'NASA', url: 'https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/' },
      { label: 'Igreja Presbiteriana dos EUA', url: 'https://pcusa.org/news-storytelling/news/2020/3/16/remembering-mathematician-medal-honor-winner-katherine-johnson' },
      { label: 'Book of Proofs', url: 'https://bookofproofs.github.io/history/20th-century/johnson-katherine.html' },
    ],
  },
};

/** Ordem cronológica de nascimento. */
export const TIMELINE: Circle[] = [CIRCLES.ada, CIRCLES.bertha, CIRCLES.enedina, CIRCLES.katherine];
