export type CircleId = 'ada' | 'bertha' | 'enedina' | 'katherine';

export type Answer = 'yes' | 'no';

export interface Card {
  circleId: CircleId;
  theme: 'Hobby' | 'Séries' | 'Rotina';
  statement: string;
  /** Como a situação aparece na lista de interesses do perfil. */
  interest: string;
  /** Por que essa situação conversa com a área. Aparece no resultado. */
  bridge: string;
}

export const ANSWERS: { id: Answer; label: string }[] = [
  { id: 'no', label: 'Não fiz' },
  { id: 'yes', label: 'Já fiz' },
];

/** Só aparece quando dois ou mais círculos empatam: ela escolhe entre eles. */
export const TIEBREAK: Record<CircleId, string> = {
  ada: 'Criar algo novo no computador ou no celular',
  bertha: 'Descobrir por que uma coisa acontece',
  enedina: 'Fazer uma coisa funcionar melhor',
  katherine: 'Achar o sentido escondido nos números',
};

export const CARDS: Card[] = [
  {
    circleId: 'ada',
    theme: 'Hobby',
    statement: 'Já peguei uma receita ou um tutorial e fiz do meu jeito.',
    interest: 'Inventar o meu jeito',
    bridge: 'Criar tecnologia também é juntar peças que já existem de um jeito novo.',
  },
  {
    circleId: 'katherine',
    theme: 'Hobby',
    statement: 'Já percebi o padrão de um jogo ou quiz antes de me contarem.',
    interest: 'Jogos e padrões',
    bridge: 'Procurar padrões é o que se faz ao analisar dados.',
  },
  {
    circleId: 'enedina',
    theme: 'Rotina',
    statement: 'Já mudei a ordem das tarefas para o dia andar melhor.',
    interest: 'Organizar processos',
    bridge: 'Achar onde o processo trava e redesenhar o caminho é trabalho de engenharia.',
  },
  {
    circleId: 'bertha',
    theme: 'Hobby',
    statement: 'Já passei horas pesquisando um assunto só por curiosidade.',
    interest: 'Pesquisar a fundo',
    bridge: 'Passar horas atrás de uma resposta é boa parte do trabalho de pesquisa.',
  },
  {
    circleId: 'ada',
    theme: 'Séries',
    statement: 'Já adivinhei o final de uma série juntando os detalhes.',
    interest: 'Séries de mistério',
    bridge: 'Quem programa também junta pistas pequenas para entender por que algo deu errado.',
  },
  {
    circleId: 'katherine',
    theme: 'Rotina',
    statement: 'Já refiz uma conta porque o valor parecia errado.',
    interest: 'Conferir números',
    bridge: 'Conferir se o número faz sentido foi exatamente o que John Glenn pediu a Katherine.',
  },
  {
    circleId: 'enedina',
    theme: 'Séries',
    statement: 'Já montei, consertei ou reformei alguma coisa em casa.',
    interest: 'Reformas e bastidores',
    bridge: 'Uma obra também depende de tempo, material e ordem certa.',
  },
  {
    circleId: 'bertha',
    theme: 'Séries',
    statement: 'Já terminei um documentário e fui procurar mais sobre o tema.',
    interest: 'Documentários',
    bridge: 'Um estudo costuma começar assim, com uma pergunta que sobrou de outro.',
  },
  {
    circleId: 'ada',
    theme: 'Rotina',
    statement: 'Já mexi nas configurações de um aparelho até ele ficar do meu jeito.',
    interest: 'Inventar o meu jeito',
    bridge: 'Testar, ver o que muda e tentar de novo é como se aprende computação.',
  },
  {
    circleId: 'katherine',
    theme: 'Rotina',
    statement: 'Já comparei preços ou gastos até achar a melhor opção.',
    interest: 'Conferir números',
    bridge: 'Comparar opções com números é a rotina de quem trabalha com exatas.',
  },
  {
    circleId: 'enedina',
    theme: 'Hobby',
    statement: 'Já olhei para uma ponte ou um brinquedo e quis saber como funciona.',
    interest: 'Reformas e bastidores',
    bridge: 'Engenheiras calculam por que uma ponte fica de pé e o que a faria cair.',
  },
  {
    circleId: 'bertha',
    theme: 'Hobby',
    statement: 'Já cuidei de uma planta ou de um bicho e notei o que fazia bem a ele.',
    interest: 'Pesquisar a fundo',
    bridge: 'Biólogas também observam um ser vivo e anotam o que muda.',
  },
];

/** Cada interesse aparece uma vez só, mesmo quando dois cards falam dele. */
export const INTERESTS = [...new Set(CARDS.map((card) => card.interest))];
