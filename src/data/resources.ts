export interface Resource {
  path: string;
  title: string;
  /** Para que serve, em uma frase. */
  purpose: string;
}

/** As páginas que aparecem no menu e em "Explore". */
export const RESOURCES: Resource[] = [
  { path: 'vagas/', title: 'Vagas e bolsas', purpose: 'Onde se candidatar agora, com prazo e link oficial.' },
  { path: 'mapa/', title: 'Mapa de grupos e eventos', purpose: 'Quem já se reúne no seu estado e o que dá para fazer pela internet.' },
  { path: 'perspectivas/', title: 'Perspectivas profissionais', purpose: 'Onde o mercado está aquecido e quanto ganham as mulheres em cada área.' },
  { path: 'carreiras/', title: 'Carreiras', purpose: '12 trabalhos por dentro: o que ela faz, quanto ganha e como começar.' },
  { path: 'dicionario/', title: 'Dicionário', purpose: '100 palavras técnicas explicadas com exemplos do dia a dia.' },
  { path: 'mulheres/', title: 'Conheça outras mulheres da área', purpose: 'Figuras públicas para você acompanhar e se inspirar.' },
];
