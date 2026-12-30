/** Cenas que levam a um cargo de careers.ts. Mais de uma pode levar ao mesmo. */
export interface Scene {
  scene: string;
  /** O que essa cena tem a ver com o cargo. */
  link: string;
  careerId: string;
}

export const EVERYDAY: Scene[] = [
  { scene: 'O app que eu abri', link: 'Alguém escreveu e testou cada tela.', careerId: 'desenvolvedora-de-aplicativos' },
  { scene: 'A vacina que eu tomei', link: 'Alguém estudou células para criar a fórmula.', careerId: 'biotecnologista' },
  { scene: 'O sinal do meu celular', link: 'Alguém decidiu onde a antena ia ficar.', careerId: 'engenheira-de-telecomunicacoes' },
  { scene: 'O raio-x que eu fiz', link: 'Alguém ajustou a máquina e a dose.', careerId: 'fisica-medica' },
];

export const UNEXPECTED: Scene[] = [
  { scene: 'O carro da Fórmula 1', link: 'Alguém projetou peças para aguentar a corrida.', careerId: 'engenheira-mecanica' },
  { scene: 'O monstro de verdade no filme', link: 'Efeitos práticos: o boneco se mexe por dentro.', careerId: 'engenheira-mecanica' },
  { scene: 'O palco do show', link: 'Alguém calculou o peso de luz, som e gente.', careerId: 'engenheira-civil' },
  { scene: 'O golpe que não chegou em mim', link: 'Alguém achou a falha antes.', careerId: 'analista-de-seguranca-digital' },
];
