/** O nome do quiz no menu e nos botões. */
export const MATCH_TITLE = 'Encontre o seu match';

export interface Resource {
  path: string;
  title: string;
  /** Nome curto, para o menu do topo caber em uma linha. */
  short: string;
  /** Para que serve, em uma frase. */
  purpose: string;
}

/** As páginas do menu e do rodapé. O match fica na página inicial. */
export const RESOURCES: Resource[] = [
  { path: 'carreiras/', title: 'Carreiras', short: 'Carreiras', purpose: 'Quem calcula o palco de um show e quem barra golpes na internet: o que fazem, quanto ganham e como começar.' },
  { path: 'perspectivas/', title: 'Mercado e salários', short: 'Mercado', purpose: 'Onde há mais trabalho, quem contrata e onde a diferença entre o salário delas e o deles é menor.' },
  { path: 'vagas/', title: 'Vagas e bolsas', short: 'Vagas', purpose: 'Estágio, trainee, bolsa e curso, com o prazo à vista. O que já fechou sai da lista.' },
  { path: 'mapa/', title: 'Grupos e eventos', short: 'Grupos', purpose: 'Do Acre ao Rio Grande do Sul, tem mulher se juntando para programar, pesquisar e montar robô. Ache quem está perto de você.' },
  { path: 'mulheres/', title: 'Mulheres da área', short: 'Mulheres', purpose: 'Enedina dava aulas e estudava à noite antes de se tornar a primeira engenheira negra do Brasil. Leia outras histórias como a dela.' },
  { path: 'dicionario/', title: 'Descomplique o vocabulário', short: 'Descomplique', purpose: 'A vaga pedia back-end, API e UX, e você fechou a aba? Volte lá sabendo o que cada palavra quer dizer.' },
];
