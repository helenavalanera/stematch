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
  color: string;
  portrait: string;
  portraitAlt: string;
  /** O que ela gostava ou fazia antes, em destaque na linha do tempo. */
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
    color: 'var(--color-ada)',
    portrait: ada,
    portraitAlt: 'Ilustração de Ada Lovelace com tranças presas, pérolas e vestido azul com gola de renda',
    everyday: 'Aos 12 anos, desenhava uma máquina de voar.',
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
    color: 'var(--color-bertha)',
    portrait: bertha,
    portraitAlt: 'Ilustração de Bertha Lutz de camisa clara, observando plantas com uma lupa',
    everyday: 'Na infância, juntava besouros, formigas e borboletas.',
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
    color: 'var(--color-enedina)',
    portrait: enedina,
    portraitAlt: 'Ilustração de Enedina Marques, mulher negra de blazer verde e colar de pérolas, diante de um vale',
    everyday: 'Dava aulas no interior do Paraná e estudava à noite.',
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
    color: 'var(--color-katherine)',
    portrait: katherine,
    portraitAlt: 'Ilustração de Katherine Johnson, mulher negra de óculos e vestido azul, diante de um quadro com órbitas',
    everyday: 'Jogava cartas e cantava no coral da igreja.',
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
