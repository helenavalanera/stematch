import { PARTNERS, PARTNERS_URL } from './partners.ts';

export const STATES = {
  AC: 'Acre', AL: 'Alagoas', AM: 'Amazonas', AP: 'Amapá', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal',
  ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MG: 'Minas Gerais', MS: 'Mato Grosso do Sul',
  MT: 'Mato Grosso', PA: 'Pará', PB: 'Paraíba', PE: 'Pernambuco', PI: 'Piauí', PR: 'Paraná',
  RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RO: 'Rondônia', RR: 'Roraima', RS: 'Rio Grande do Sul',
  SC: 'Santa Catarina', SE: 'Sergipe', SP: 'São Paulo', TO: 'Tocantins',
};

export type State = keyof typeof STATES;

export const INITIATIVE_KINDS = {
  group: 'Grupo de mulheres',
  club: 'Clube de ciências',
  project: 'Projeto para meninas e mulheres',
};

export interface Initiative {
  uf: State;
  kind: keyof typeof INITIATIVE_KINDS;
  name: string;
  description: string;
  url: string;
}

const PYLADIES = 'Encontros para mulheres aprenderem Python e análise de dados, do começo.';
const R_LADIES = 'Encontros de estatística e dados. A lista de grupos está em inglês.';

/** Conferido em 28/12/2026 nas listas oficiais das redes e nos sites dos projetos. */
const GROUPS: Initiative[] = [
  { uf: 'PA', kind: 'group', name: 'PyLadies Belém', description: PYLADIES, url: 'https://instagram.com/pyladiesbelem' },
  { uf: 'MG', kind: 'group', name: 'PyLadies Belo Horizonte', description: PYLADIES, url: 'https://www.instagram.com/pyladiesbh/' },
  { uf: 'SC', kind: 'group', name: 'PyLadies Blumenau', description: PYLADIES, url: 'https://www.instagram.com/pyladies_blumenau/' },
  { uf: 'RR', kind: 'group', name: 'PyLadies Boa Vista', description: PYLADIES, url: 'https://brasil.pyladies.com/locations/' },
  { uf: 'RS', kind: 'group', name: 'PyLadies Caxias do Sul', description: PYLADIES, url: 'https://www.instagram.com/pyladiescaxiasdosul' },
  { uf: 'PR', kind: 'group', name: 'PyLadies Curitiba', description: PYLADIES, url: 'https://brasil.pyladies.com/locations/' },
  { uf: 'DF', kind: 'group', name: 'PyLadies Distrito Federal', description: PYLADIES, url: 'https://www.instagram.com/pyladiesdf/' },
  { uf: 'SC', kind: 'group', name: 'PyLadies Florianópolis', description: PYLADIES, url: 'https://brasil.pyladies.com/locations/' },
  { uf: 'CE', kind: 'group', name: 'PyLadies Fortaleza', description: PYLADIES, url: 'https://www.instagram.com/pyladiesfortaleza/' },
  { uf: 'GO', kind: 'group', name: 'PyLadies Goiânia', description: PYLADIES, url: 'https://www.instagram.com/pyladies_goiania/' },
  { uf: 'RJ', kind: 'group', name: 'PyLadies Macaé', description: PYLADIES, url: 'https://www.instagram.com/pyladies_macae/' },
  { uf: 'AL', kind: 'group', name: 'PyLadies Maceió', description: PYLADIES, url: 'https://www.instagram.com/pyladiesmaceio/' },
  { uf: 'AM', kind: 'group', name: 'PyLadies Manaus', description: PYLADIES, url: 'https://www.instagram.com/pyladiesmanaus/' },
  { uf: 'RN', kind: 'group', name: 'PyLadies Natal', description: PYLADIES, url: 'https://www.instagram.com/pyladiesnatal/' },
  { uf: 'RJ', kind: 'group', name: 'PyLadies Nova Iguaçu', description: PYLADIES, url: 'https://www.instagram.com/pyladiesrural/' },
  { uf: 'PB', kind: 'group', name: 'PyLadies Paraíba', description: PYLADIES, url: 'https://www.instagram.com/pyladiespb/' },
  { uf: 'PI', kind: 'group', name: 'PyLadies Parnaíba', description: PYLADIES, url: 'https://www.instagram.com/pyladiesphb/' },
  { uf: 'RS', kind: 'group', name: 'PyLadies Porto Alegre', description: PYLADIES, url: 'https://www.instagram.com/pyladiespoa/' },
  { uf: 'PE', kind: 'group', name: 'PyLadies Recife', description: PYLADIES, url: 'https://www.instagram.com/pyladiesrecife/' },
  { uf: 'SP', kind: 'group', name: 'PyLadies Ribeirão Preto', description: PYLADIES, url: 'https://brasil.pyladies.com/locations/' },
  { uf: 'RJ', kind: 'group', name: 'PyLadies Rio de Janeiro', description: PYLADIES, url: 'https://instagram.com/pyladiesrio' },
  { uf: 'SP', kind: 'group', name: 'PyLadies Rosana', description: PYLADIES, url: 'https://brasil.pyladies.com/locations/' },
  { uf: 'BA', kind: 'group', name: 'PyLadies Salvador', description: PYLADIES, url: 'https://www.instagram.com/pyladies.ssa/' },
  { uf: 'SP', kind: 'group', name: 'PyLadies São Carlos', description: PYLADIES, url: 'https://www.instagram.com/pyladiessanca/' },
  { uf: 'SP', kind: 'group', name: 'PyLadies São José dos Campos', description: PYLADIES, url: 'https://brasil.pyladies.com/locations/' },
  { uf: 'MA', kind: 'group', name: 'PyLadies São Luís', description: PYLADIES, url: 'https://www.instagram.com/pyladies.slz/' },
  { uf: 'SP', kind: 'group', name: 'PyLadies São Paulo', description: PYLADIES, url: 'https://brasil.pyladies.com/locations/' },
  { uf: 'SE', kind: 'group', name: 'PyLadies Sergipe', description: PYLADIES, url: 'https://www.instagram.com/pyladiessergipe/' },
  { uf: 'SP', kind: 'group', name: 'PyLadies Sorocaba', description: PYLADIES, url: 'https://www.instagram.com/PyLadiesSorocaba/' },
  { uf: 'MG', kind: 'group', name: 'PyLadies Sul de Minas Gerais', description: PYLADIES, url: 'https://www.instagram.com/pyladiesmg/' },
  { uf: 'PI', kind: 'group', name: 'PyLadies Teresina', description: PYLADIES, url: 'https://www.instagram.com/pyladiesthe/' },
  { uf: 'MG', kind: 'group', name: 'R-Ladies Belo Horizonte', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'DF', kind: 'group', name: 'R-Ladies Brasília', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'PR', kind: 'group', name: 'R-Ladies Curitiba', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'SC', kind: 'group', name: 'R-Ladies Florianópolis', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'CE', kind: 'group', name: 'R-Ladies Fortaleza', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'GO', kind: 'group', name: 'R-Ladies Goiânia', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'MG', kind: 'group', name: 'R-Ladies Lavras', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'RN', kind: 'group', name: 'R-Ladies Natal', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'RJ', kind: 'group', name: 'R-Ladies Niterói', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'RS', kind: 'group', name: 'R-Ladies Porto Alegre', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'PE', kind: 'group', name: 'R-Ladies Recife', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'SP', kind: 'group', name: 'R-Ladies Ribeirão Preto', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'RJ', kind: 'group', name: 'R-Ladies Rio de Janeiro', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'BA', kind: 'group', name: 'R-Ladies Salvador', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'ES', kind: 'group', name: 'R-Ladies São Mateus', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'SP', kind: 'group', name: 'R-Ladies São Paulo', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'ES', kind: 'group', name: 'R-Ladies Vitória', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'SP', kind: 'group', name: 'R-Ladies Americana', description: R_LADIES, url: 'https://rladies.org/chapters/' },
  { uf: 'PA', kind: 'club', name: 'Clube de Ciências da UFPA', description: 'Criado em 1979, em Belém, é a origem de outros clubes de ciências do estado. Para estudantes da educação básica.', url: 'https://iemci.ufpa.br/' },
  { uf: 'PR', kind: 'club', name: 'Rede de Clubes de Ciência', description: 'Clubes em escolas estaduais, alguns só de meninas. Pergunte na escola se já existe um.', url: 'https://www.jornaldooeste.com.br/clube-de-ciencia/' },
  { uf: 'SC', kind: 'club', name: 'Clubes de Ciências de Blumenau', description: 'Projeto da FURB com escolas da rede municipal. Procure o nome no catálogo de extensão.', url: 'https://www.furb.br/_upl/files/extensao/Catalogo%20de%20Extensao%202024.pdf' },
  { uf: 'MS', kind: 'project', name: 'Meninas Cientistas do Pantanal', description: 'Projeto da UFMS para meninas de 11 a 14 anos de Corumbá e Ladário.', url: 'https://www.ufms.br/meninas-cientistas-do-pantanal-desperta-vocacoes-e-rompe-barreiras-de-genero-na-ciencia/' },
  { uf: 'AP', kind: 'project', name: 'Meninas na Computação', description: 'Projeto da Unifap, em Macapá, para mulheres entrarem e permanecerem nos cursos de computação.', url: 'https://www2.unifap.br/ccomputacao/pesquisa-e-desenvolvimento/projetos-de-extensao/' },
  { uf: 'RJ', kind: 'project', name: 'Include Meninas UFF', description: 'Aproxima da computação alunas do ensino fundamental e médio, em Niterói.', url: 'https://sites.google.com/view/include-meninas-uff' },
  { uf: 'SP', kind: 'project', name: 'Elas na Engenharia', description: 'Projeto da Unicamp que apoia universitárias e leva engenharia a meninas do ensino médio público.', url: 'https://elasnaengenharia.com.br/' },
  { uf: 'MG', kind: 'project', name: 'Meninas Digitais UFJF', description: 'Oficinas de computação para meninas, em Juiz de Fora.', url: 'https://www2.ufjf.br/noticias/2023/03/23/por-mais-meninas-no-mundo-digital/' },
];

const PROJECTS: Initiative[] = (Object.keys(PARTNERS) as State[]).flatMap((uf) =>
  PARTNERS[uf]!.map(([name, host, page]) => ({
    uf,
    kind: 'project' as const,
    name,
    description: `${host}. Parceiro do programa Meninas Digitais, da Sociedade Brasileira de Computação.`,
    url: `${PARTNERS_URL}${page}/`,
  })),
);

export const INITIATIVES = [...GROUPS, ...PROJECTS];

export interface OnlineInitiative {
  name: string;
  audience: string;
  description: string;
  /** Data já confirmada. Aparece em destaque. */
  date?: string;
  /** O que se sabe sobre a próxima edição. */
  note: string;
  url: string;
}

/** Só o que é gratuito e pode ser feito de qualquer lugar. */
export const ONLINE: OnlineInitiative[] = [
  { name: 'Dia das Mulheres e Meninas na Ciência', audience: 'Para todas', description: 'Universidades e institutos fazem palestras e oficinas. Em 2026, a Fiocruz teve programação em várias cidades e transmissão on-line.', date: '11 de fevereiro de 2027', note: 'Observação: a programação ainda não saiu.', url: 'https://fiocruz.br/noticia/2026/02/fiocruz-promove-programacao-nacional-pelo-dia-internacional-das-mulheres-e-meninas' },
  { name: 'Encontros da WoMakersCode', audience: 'Para adultas', description: 'Conversas e oficinas de tecnologia, com espaço para quem está começando.', note: 'Sem data confirmada. Acompanhe pelo site e pelas redes.', url: 'https://www.womakerscode.org/eventos' },
  { name: 'Olimpíada Feminina de Biologia', audience: 'Para meninas na escola', description: 'Prova on-line e gratuita, com minicurso.', note: 'Em 2026, as inscrições foram de 1º de junho a 25 de julho.', url: 'https://olimpiadafemininadebiologia.org/' },
  { name: 'Quimeninas', audience: 'Para meninas na escola', description: 'Olimpíada on-line de química, do 9º ano ao ensino médio, incluindo a EJA.', note: 'Ainda não encontramos a data de 2027.', url: 'https://obquimica.org/olimpiada' },
  { name: 'Technovation Girls', audience: 'De 8 a 18 anos', description: 'Equipes criam um aplicativo para resolver um problema da comunidade, com mentoria.', note: 'Uma edição por ano. Veja as regras da atual.', url: 'https://www.technovationbrasil.org/' },
];

export interface YearlyEvent {
  name: string;
  description: string;
  when: string;
  /** Mês da última edição, para o calendário. */
  month: number;
  /** Só para data fixa ou já confirmada (AAAA-MM-DD). */
  date?: string;
  url: string;
}

export const EVENTS: YearlyEvent[] = [
  { name: 'Dia das Mulheres e Meninas na Ciência', description: 'Universidades e institutos fazem palestras e oficinas.', when: 'Todo ano, em 11 de fevereiro.', month: 2, date: '2027-02-11', url: 'https://www.un.org/en/observances/women-and-girls-in-science-day' },
  { name: 'AWSome Women Community Summit', description: 'Encontro de mulheres que trabalham com computação em nuvem.', when: 'Em 2026, foi em 14 de março, no Recife.', month: 3, url: 'https://agenda-tech-brasil-site.js.org/' },
  { name: 'Olimpíada Feminina de Biologia', description: 'Para meninas na escola, on-line e gratuita.', when: 'Em 2026, as inscrições foram de 1º de junho a 25 de julho.', month: 6, url: 'https://olimpiadafemininadebiologia.org/' },
  { name: 'Dia Internacional das Mulheres na Engenharia', description: 'Data mundial, com eventos e histórias de engenheiras.', when: 'Todo ano, em 23 de junho.', month: 6, date: '2027-06-23', url: 'https://www.inwed.org.uk/' },
  { name: 'Mulher Tech Sim Senhor', description: 'Encontro sobre mulheres na tecnologia.', when: 'Em 2026, foi em 1º de agosto, em João Pessoa.', month: 8, url: 'https://agenda-tech-brasil-site.js.org/' },
  { name: 'STEM Women Congress Brasil', description: 'Congresso sobre mulheres em STEM, presencial e on-line.', when: 'Em 2026, foi em 19 de agosto, em São Paulo.', month: 8, url: 'https://www.globalstemwomen.org/pt-br/brazil-chapter' },
  { name: 'Python Brasil', description: 'Conferência aberta a todas as pessoas que usam ou querem aprender Python.', when: 'Em 2026, começou em 14 de outubro, em Florianópolis.', month: 10, url: 'https://2026.pythonbrasil.org.br/' },
];
