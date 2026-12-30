export interface Company {
  name: string;
  text: string;
  source: string;
  url: string;
}

/** Empresas com um programa para mulheres em STEM ou reconhecidas em 2026. Não é ranking nosso nem indicação de vaga aberta. */
export const PROGRAMS: Company[] = [
  { name: 'B3', text: 'O estágio Manas da Tech é só para mulheres. Já formou 80 estudantes, e 72% foram efetivadas. A última turma abriu em julho de 2026.', source: 'TI Inside', url: 'https://tiinside.com.br/29/07/2026/b3-lanca-programa-de-estagio-em-tecnologia-exclusivo-para-mulheres/' },
  { name: 'iFood', text: 'O Elas São Tech já resultou em mais de 70 contratações em um ano. As inscrições de 2026 foram de 15 de abril a 2 de maio.', source: 'iFood', url: 'https://institucional.ifood.com.br/inovacao/ifood-vagas-mulheres-tecnologia-elas-sao-tech/' },
  { name: 'TIM', text: 'O estágio Elas Fazem STEM é exclusivo para mulheres, no Rio de Janeiro.', source: 'página do programa', url: 'https://programadeestagiostem.gupy.io/' },
  { name: 'Motiva', text: 'O trainee de 2027 tem meta de metade das vagas para mulheres.', source: 'Motiva', url: 'https://www.motiva.com.br/noticias/motiva-trainee-quest-2027-inscricoes-abertas-salario-10-mil/' },
];

/** As brasileiras na lista da Forbes de 2026, com a posição entre 400 empresas do mundo. */
export const FORBES_2026 = {
  url: 'https://forbes.com.br/forbes-mulher/2026/10/7-empresas-brasileiras-estao-entre-as-melhores-do-mundo-para-mulheres-veja-top-10/',
  companies: ['Natura (28ª)', 'Nubank (93ª)', 'Embraer (95ª)', 'Bradesco (145ª)', 'Vale (151ª)', 'Banco do Brasil (216ª)', 'Petrobras (281ª)'],
};
