import type { CircleId } from './cards.ts';

export interface Community {
  name: string;
  description: string;
  firstStep: string;
  url: string;
  inEnglish?: boolean;
}

export const COMMUNITIES: Record<CircleId, Community[]> = {
  ada: [
    { name: 'PrograMaria', description: 'Guias e encontros sobre tecnologia para mulheres.', firstStep: 'Leia um dos guias para quem está começando.', url: 'https://www.programaria.org/' },
    { name: 'WoMakersCode', description: 'Oficinas e mentorias de tecnologia para mulheres, inclusive quem está mudando de carreira.', firstStep: 'Veja as próximas oficinas e mentorias.', url: 'https://womakerscode.org/' },
    { name: 'Feministech', description: 'Coletivo de mulheres e pessoas não binárias que compartilham o que aprendem sobre tecnologia.', firstStep: 'Assista a uma transmissão do coletivo.', url: 'https://feministech.com.br/' },
    { name: 'Tech Sisters', description: 'Comunidade que promove o hackathon do qual o STEMatch participa.', firstStep: 'Acompanhe as novidades no Instagram.', url: 'https://www.instagram.com/tech.sisterss/' },
  ],
  katherine: [
    { name: 'PyLadies Brasil', description: 'Grupos em várias cidades para aprender Python e análise de dados.', firstStep: 'Procure o grupo mais perto de você.', url: 'https://brasil.pyladies.com/' },
    { name: 'Mulheres nas Exatas', description: 'Grupo criado em 2026 por uma doutoranda da USP para trocar oportunidades e apoio, com participantes de todo o país.', firstStep: 'Leia a reportagem, que explica como o grupo funciona.', url: 'https://agencia.fapesp.br/iniciativa-conecta-mulheres-que-trabalham-com-exatas/59021' },
    { name: 'R-Ladies', description: 'Rede internacional de estatística e visualização de dados.', firstStep: 'Veja se há um grupo no Brasil perto de você.', url: 'https://rladies.org/chapters/', inEnglish: true },
    { name: '{reprograma}', description: 'Ensina programação a mulheres.', firstStep: 'Veja quando abre a próxima turma.', url: 'https://reprograma.com.br/' },
  ],
  enedina: [
    { name: 'Programa Mulher', description: 'Iniciativa do Sistema Confea/Crea para mulheres nas engenharias, na agronomia e nas geociências.', firstStep: 'Confira a agenda da sua região.', url: 'https://www.confea.org.br/' },
    { name: 'Mulheres de Produto', description: 'Comunidade para quem gosta de organizar processos e tirar produtos do papel.', firstStep: 'Ouça um relato de transição de carreira.', url: 'https://mulheresdeproduto.com/' },
    { name: 'Ladies That UX', description: 'Encontros sobre como desenhar serviços e experiências mais simples.', firstStep: 'Veja se há um grupo na sua cidade.', url: 'https://ladiesthatux.com/', inEnglish: true },
  ],
  bertha: [
    { name: 'Parent in Science', description: 'Movimento de pesquisadoras sobre maternidade e carreira na ciência.', firstStep: 'Leia uma história de quem concilia as duas.', url: 'https://www.parentinscience.com/' },
    { name: 'Rede Brasileira de Mulheres Cientistas', description: 'Pesquisadoras de várias áreas que defendem mais espaço para mulheres na ciência.', firstStep: 'Leia os textos públicos da rede.', url: 'https://mulherescientistas.org/' },
    { name: 'Ciência & Mulher', description: 'Canal da SBPC com histórias de pesquisadoras.', firstStep: 'Leia uma entrevista sobre um tema que te intriga.', url: 'https://sbpcnet.org.br/' },
  ],
};
