export interface Resource {
  path: string;
  title: string;
  /** Para que serve, em uma frase. */
  purpose: string;
}

/** As páginas do menu lateral, do rodapé e de "Explore". */
export const RESOURCES: Resource[] = [
  { path: 'vagas/', title: 'Vagas e bolsas', purpose: 'Estágio, trainee, bolsa e curso, com o prazo à vista. O que já fechou sai da lista.' },
  { path: 'mapa/', title: 'Mapa de grupos e eventos', purpose: 'Do Acre ao Rio Grande do Sul, tem mulher se juntando para programar, pesquisar e montar robô. Ache quem está perto de você.' },
  { path: 'perspectivas/', title: 'Perspectivas profissionais', purpose: 'Antes de responder qual é a sua pretensão salarial, veja quanto as mulheres já ganham em cada área.' },
  { path: 'carreiras/', title: 'Carreiras', purpose: 'O palco que segura o show, o golpe que não chegou até você. Alguém trabalha nisso: veja o que ela faz, quanto ganha e por onde se começa.' },
  { path: 'dicionario/', title: 'Dicionário', purpose: 'A vaga pedia back-end, API e UX, e você fechou a aba? Volte lá sabendo o que cada palavra quer dizer.' },
  { path: 'mulheres/', title: 'Conheça outras mulheres da área', purpose: 'Enedina dava aulas e estudava à noite antes de se tornar a primeira engenheira negra do Brasil. Leia outras histórias como a dela.' },
];
