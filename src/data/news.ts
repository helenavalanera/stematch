export interface NewsItem {
  title: string;
  summary: string;
  source: string;
  /** AAAA-MM-DD */
  date: string;
  url: string;
}

/** Curadoria manual, da mais recente para a mais antiga. Os resumos são nossos. */
export const NEWS: NewsItem[] = [
  {
    title: 'Empresa de tecnologia de MS fecha o ano com 57% de mulheres',
    summary: 'A Digix, fundada por Suely Almoas, vai na contramão do setor: no ritmo atual, o país só chegaria ao equilíbrio entre especialistas em TI por volta de 2110.',
    source: 'O Jacaré',
    date: '2026-12-22',
    url: 'https://www.ojacare.com.br/2026/12/22/na-contramao-do-pais-empresa-de-tecnologia-de-ms-fecha-2026-com-57-de-mulheres-na-equipe/',
  },
  {
    title: 'STEM Day Ceará discute como levar mais mulheres à liderança',
    summary: 'O encontro teve 390 participações. A falta de modelos femininos foi citada por 86,8% das organizações ouvidas.',
    source: 'Portal Nosso Meio',
    date: '2026-12-14',
    url: 'https://nossomeio.com.br/stem-day-ceara-lideranca-mulheres-ciencia-tecnologia/',
  },
  {
    title: 'Programa de trainee quer metade das vagas com mulheres',
    summary: 'A Motiva abriu 26 vagas e dá atenção especial à presença feminina em Engenharia e Tecnologia.',
    source: 'Motiva',
    date: '2026-12-09',
    url: 'https://www.motiva.com.br/noticias/motiva-trainee-quest-2027-inscricoes-abertas-salario-10-mil/',
  },
];
