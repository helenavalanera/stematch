import type { CircleId } from './cards.ts';

export interface Term {
  name: string;
  circleId: CircleId;
  /** O que é, sem usar outro termo técnico. */
  meaning: string;
  /** Onde ela já encontrou isso. */
  example: string;
}

/** Explicações nossas, simplificadas de propósito. */
export const TERMS: Term[] = [
  { name: 'Algoritmo', circleId: 'ada', meaning: 'Uma sequência de passos para chegar a um resultado.', example: 'Uma receita de bolo é um algoritmo. O que escolhe os vídeos que aparecem para você também.' },
  { name: 'API', circleId: 'ada', meaning: 'Um jeito combinado de um programa pedir algo a outro.', example: 'O app de entrega mostra um mapa que não é dele: ele pede o mapa a outro serviço.' },
  { name: 'Back-end', circleId: 'ada', meaning: 'A parte do site ou app que você não vê: guarda, calcula e confere.', example: 'Você toca em "comprar". Quem confere o estoque é o back-end.' },
  { name: 'Código aberto', circleId: 'ada', meaning: 'Programa cujo texto qualquer pessoa pode ler, usar e melhorar, seguindo a licença.', example: 'Como uma receita publicada com os ingredientes e o modo de fazer.' },
  { name: 'Criptografia', circleId: 'ada', meaning: 'Embaralhar uma mensagem para que só quem tem a chave consiga ler.', example: 'É o que protege suas conversas em aplicativos de mensagem.' },
  { name: 'Front-end', circleId: 'ada', meaning: 'A parte do site ou app que você vê e toca.', example: 'Botões, cores e textos desta página.' },
  { name: 'Inteligência artificial (IA)', circleId: 'ada', meaning: 'Programas que fazem tarefas que costumam exigir raciocínio humano, como reconhecer imagens ou escrever. Muitos aprendem com exemplos, e podem errar.', example: 'O celular que agrupa as fotos da mesma pessoa.' },
  { name: 'Nuvem', circleId: 'ada', meaning: 'Computadores de outra empresa que você usa pela internet.', example: 'Suas fotos continuam lá mesmo se o celular quebrar.' },
  { name: 'UX', circleId: 'ada', meaning: 'Sigla em inglês para experiência de quem usa. É o trabalho de deixar algo fácil e agradável.', example: 'Achar o botão de cancelar sem precisar procurar.' },

  { name: 'Amostra', circleId: 'katherine', meaning: 'Uma parte escolhida para representar o todo.', example: 'Provar uma colher para saber se a panela inteira precisa de sal.' },
  { name: 'Banco de dados', circleId: 'katherine', meaning: 'Informações guardadas de forma organizada, para achar rápido.', example: 'A agenda de contatos do celular.' },
  { name: 'Big data', circleId: 'katherine', meaning: 'Tantos dados, chegando tão rápido, que uma planilha comum não dá conta.', example: 'Os trajetos de todos os carros de uma cidade em um app de rota.' },
  { name: 'Geoprocessamento', circleId: 'katherine', meaning: 'Juntar mapas e dados para entender o que acontece em cada lugar.', example: 'O mapa que mostra os pontos de alagamento do bairro.' },
  { name: 'Mediana', circleId: 'katherine', meaning: 'O valor do meio quando se coloca tudo em ordem.', example: 'Se uma pessoa da sala é milionária, a média de salário engana. A mediana, bem menos.' },
  { name: 'Probabilidade', circleId: 'katherine', meaning: 'O quanto se espera que algo aconteça.', example: 'Com 70% de chance de chuva, vale levar o guarda-chuva.' },
  { name: 'Python', circleId: 'katherine', meaning: 'Uma linguagem para dar instruções ao computador, popular entre iniciantes e em análise de dados.', example: 'Com poucas linhas, dá para renomear centenas de arquivos.' },
  { name: 'SQL', circleId: 'katherine', meaning: 'Linguagem para fazer perguntas a um banco de dados.', example: '"Quais clientes compraram em dezembro?", escrito de um jeito que o computador entende.' },

  { name: 'Automação', circleId: 'enedina', meaning: 'Fazer uma tarefa repetida acontecer sozinha.', example: 'A máquina de lavar que enxágua e centrifuga sem você por perto.' },
  { name: 'Eficiência energética', circleId: 'enedina', meaning: 'Fazer o mesmo gastando menos energia.', example: 'A etiqueta de A a G na geladeira.' },
  { name: 'Logística', circleId: 'enedina', meaning: 'Planejar para que cada coisa chegue ao lugar certo, na hora certa.', example: 'Montar a rota do dia para não passar duas vezes na mesma rua.' },
  { name: 'Protótipo', circleId: 'enedina', meaning: 'Uma primeira versão feita para testar.', example: 'Costurar a peça em tecido barato antes de cortar o definitivo.' },
  { name: 'Robótica', circleId: 'enedina', meaning: 'Criar máquinas que percebem o que está em volta e agem.', example: 'O aspirador que desvia do sofá.' },
  { name: 'Sensor', circleId: 'enedina', meaning: 'Peça que percebe algo, como luz, calor ou movimento, e avisa o sistema.', example: 'A luz do corredor que acende quando você passa.' },

  { name: 'Biodiversidade', circleId: 'bertha', meaning: 'A variedade de seres vivos de um lugar.', example: 'Um quintal com várias plantas e insetos tem mais do que um só com grama.' },
  { name: 'Bioinformática', circleId: 'bertha', meaning: 'Usar computadores para entender dados de seres vivos.', example: 'Comparar versões de um vírus para saber o que mudou.' },
  { name: 'Biotecnologia', circleId: 'bertha', meaning: 'Usar seres vivos, ou partes deles, para fazer produtos.', example: 'O fermento que faz o pão crescer é um dos usos mais antigos.' },
  { name: 'DNA', circleId: 'bertha', meaning: 'As instruções que as células usam para formar e manter um ser vivo.', example: 'É parte do motivo de você se parecer com alguém da família.' },
  { name: 'Enzima', circleId: 'bertha', meaning: 'Substância que acelera transformações nos seres vivos.', example: 'O leite sem lactose costuma ser feito com uma enzima que quebra esse açúcar.' },
  { name: 'Hipótese', circleId: 'bertha', meaning: 'Uma explicação possível, que ainda precisa ser testada.', example: '"A planta murchou por falta de água." Você rega e observa.' },
  { name: 'Iniciação científica', circleId: 'bertha', meaning: 'Participar de uma pesquisa ainda na escola ou na graduação, com orientação e, às vezes, bolsa.', example: 'É o estágio de quem quer conhecer a pesquisa.' },
];
