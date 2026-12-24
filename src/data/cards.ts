export type CircleId = 'ada' | 'bertha' | 'enedina' | 'katherine';

export type Answer = 'already' | 'explore' | 'notyet';

export interface Card {
  circleId: CircleId;
  theme: 'Hobby' | 'Séries' | 'Rotina';
  statement: string;
  /** Por que essa situação conversa com a área. Aparece no resultado. */
  bridge: string;
}

export const ANSWERS: { id: Answer; label: string }[] = [
  { id: 'notyet', label: 'Ainda não' },
  { id: 'explore', label: 'Quero experimentar' },
  { id: 'already', label: 'Eu já faço' },
];

export const CARDS: Card[] = [
  {
    circleId: 'ada',
    theme: 'Hobby',
    statement: 'Pego uma receita ou um tutorial e acabo inventando o meu jeito de fazer.',
    bridge: 'Criar tecnologia também é juntar peças que já existem de um jeito novo.',
  },
  {
    circleId: 'katherine',
    theme: 'Hobby',
    statement: 'Gosto de jogos de cartas, lógica ou quiz, e logo começo a reparar nos padrões.',
    bridge: 'Procurar padrões é o que se faz ao analisar dados.',
  },
  {
    circleId: 'enedina',
    theme: 'Rotina',
    statement: 'Quando uma tarefa trava toda semana, mudo a ordem das etapas até ela fluir.',
    bridge: 'Achar onde o processo trava e redesenhar o caminho é trabalho de engenharia.',
  },
  {
    circleId: 'bertha',
    theme: 'Hobby',
    statement: 'Quando um assunto me intriga, como plantas ou saúde, vou atrás da explicação completa.',
    bridge: 'Toda pesquisa começa com alguém que não se contentou com o resumo.',
  },
  {
    circleId: 'ada',
    theme: 'Séries',
    statement: 'Adoro séries em que os detalhes do começo só se encaixam no final.',
    bridge: 'Entender como partes pequenas se conectam é a base de qualquer sistema.',
  },
  {
    circleId: 'katherine',
    theme: 'Rotina',
    statement: 'Antes de acreditar em um preço ou uma notícia, confiro se a conta fecha.',
    bridge: 'Conferir se o número faz sentido foi exatamente o que John Glenn pediu a Katherine.',
  },
  {
    circleId: 'enedina',
    theme: 'Séries',
    statement: 'Adoro ver reformas e bastidores: como uma ideia sai do papel.',
    bridge: 'Tempo, material e ordem certa: é assim que uma obra acontece.',
  },
  {
    circleId: 'bertha',
    theme: 'Séries',
    statement: 'Gosto de documentários que explicam o porquê das coisas na natureza ou na sociedade.',
    bridge: 'Observar o mundo e perguntar por quê é o ponto de partida da ciência.',
  },
];
