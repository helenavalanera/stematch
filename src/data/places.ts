import type { CircleId } from './cards.ts';

export interface Community {
  name: string;
  description: string;
  firstStep: string;
  url: string;
}

export interface Opportunity {
  name: string;
  organization: string;
  description: string;
  url: string;
}

interface Places {
  communities: Community[];
  opportunities: Opportunity[];
}

export const PLACES: Record<CircleId, Places> = {
  ada: {
    communities: [
      { name: 'PrograMaria', description: 'Aproxima mulheres da tecnologia com conteúdo acessível e encontros.', firstStep: 'Leia um dos guias para quem está começando.', url: 'https://www.programaria.org/' },
      { name: 'WoMakersCode', description: 'Conecta e capacita mulheres em tecnologia, inclusive quem está mudando de carreira.', firstStep: 'Veja as próximas oficinas e mentorias.', url: 'https://womakerscode.org/' },
      { name: 'Feministech', description: 'Coletivo de mulheres e pessoas não binárias que compartilham o que aprendem sobre tecnologia.', firstStep: 'Assista a uma transmissão do coletivo.', url: 'https://feministech.com.br/' },
    ],
    opportunities: [
      { name: 'Programas de transição', organization: 'Laboratória', description: 'Formação para mulheres que querem mudar de área.', url: 'https://laboratoria.la/' },
      { name: 'Ciclos formativos', organization: 'PretaLab', description: 'Tecnologia e dados para mulheres negras e indígenas.', url: 'https://www.pretalab.com/' },
      { name: 'Desenvolvimento web', organization: 'Descodificadas', description: 'Trilha prática para quem começa do zero.', url: 'https://descodificadas.com.br/' },
      { name: 'Mentorias e encontros', organization: 'Cloud Girls', description: 'Apoio para entrar e crescer em computação em nuvem.', url: 'https://www.cloudgirls.com.br/' },
    ],
  },
  katherine: {
    communities: [
      { name: 'PyLadies Brasil', description: 'Grupos em várias cidades para aprender Python e análise de dados.', firstStep: 'Procure o grupo mais perto de você.', url: 'https://brasil.pyladies.com/' },
      { name: 'R-Ladies', description: 'Rede internacional de estatística e visualização de dados.', firstStep: 'Assista a um encontro, mesmo sem saber programar.', url: 'https://rladies.org/' },
      { name: '{reprograma}', description: 'Iniciativa de impacto social que forma mulheres em programação.', firstStep: 'Veja quando abre a próxima turma.', url: 'https://reprograma.com.br/' },
    ],
    opportunities: [
      { name: 'Trilhas e desafios', organization: 'Mulheres em Dados', description: 'Prática de análise para montar portfólio.', url: 'https://www.mulheresemdados.com.br/' },
      { name: 'Cursos on-line gratuitos', organization: 'Escola Virtual Gov (Enap)', description: 'Análise de informações e gestão, no seu ritmo.', url: 'https://www.escolavirtual.gov.br/' },
      { name: 'Lógica, planilhas e dados', organization: 'Fundação Bradesco', description: 'Cursos introdutórios on-line.', url: 'https://www.ev.org.br/' },
      { name: 'Bootcamps de dados e IA', organization: 'WoMakersCode', description: 'Chamadas abertas ao longo do ano.', url: 'https://womakerscode.org/' },
    ],
  },
  enedina: {
    communities: [
      { name: 'Programa Mulher', description: 'Iniciativa do Sistema Confea/Crea para mulheres nas engenharias, na agronomia e nas geociências.', firstStep: 'Confira a agenda da sua região.', url: 'https://www.confea.org.br/' },
      { name: 'Mulheres de Produto', description: 'Comunidade para quem gosta de organizar processos e tirar produtos do papel.', firstStep: 'Ouça um relato de transição de carreira.', url: 'https://mulheresdeproduto.com/' },
      { name: 'Ladies That UX', description: 'Encontros sobre como desenhar serviços e experiências mais simples.', firstStep: 'Veja se há um grupo na sua cidade.', url: 'https://ladiesthatux.com/' },
    ],
    opportunities: [
      { name: 'Oficinas e mentoria', organization: 'IEEE Women in Engineering', description: 'Rede internacional para estudantes e profissionais.', url: 'https://wie.ieee.org/' },
      { name: 'Conferência e encontros', organization: 'Product Camp Brasil', description: 'Para conhecer quem trabalha com processos e produto.', url: 'https://productcamp.com.br/' },
      { name: 'Fóruns regionais', organization: 'Confea/Crea', description: 'Troca entre quem começa e quem já atua.', url: 'https://www.confea.org.br/' },
      { name: 'Encontros e conteúdos', organization: 'Mulheres de Produto', description: 'Para quem vem de operações, atendimento ou comunicação.', url: 'https://mulheresdeproduto.com/' },
    ],
  },
  bertha: {
    communities: [
      { name: 'Parent in Science', description: 'Movimento de pesquisadoras sobre maternidade e carreira na ciência.', firstStep: 'Leia uma história de quem concilia as duas.', url: 'https://www.parentinscience.com/' },
      { name: 'Rede Brasileira de Mulheres Cientistas', description: 'Pesquisadoras de várias áreas que fortalecem a voz das mulheres na ciência.', firstStep: 'Explore os textos públicos da rede.', url: 'https://mulherescientistas.org/' },
      { name: 'Ciência & Mulher', description: 'Canal da SBPC com histórias de pesquisadoras.', firstStep: 'Leia uma entrevista sobre um tema que te intriga.', url: 'https://sbpcnet.org.br/' },
    ],
    opportunities: [
      { name: 'Para Mulheres na Ciência', organization: 'L’Oréal, UNESCO e ABC', description: 'Bolsas para pesquisadoras.', url: 'https://www.abc.org.br/' },
      { name: 'Mulheres e Meninas na Ciência', organization: 'Fiocruz', description: 'Ações que aproximam estudantes da pesquisa.', url: 'https://www.fiocruz.br/' },
      { name: 'Simpósios e editais', organization: 'Parent in Science', description: 'Apoio a mães na carreira científica.', url: 'https://www.parentinscience.com/' },
      { name: 'Reunião Anual', organization: 'SBPC', description: 'Palestras com pesquisadoras de diferentes áreas.', url: 'https://sbpcnet.org.br/' },
    ],
  },
};
