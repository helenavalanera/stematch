import data from './market.json' with { type: 'json' };
import type { CircleId } from './cards.ts';
import { STATES, type State } from './initiatives.ts';

/** Um quarto ganha até `low`, metade ganha até `middle` e três quartos ganham até `high`. */
export interface PayRange {
  low: number;
  middle: number;
  high: number;
}

interface Market {
  /** Quantas mulheres trabalham na área. */
  women: number;
  /** De cada cem pessoas, quantas são mulheres. */
  womenShare: number;
  /** Salário delas em cargos que costumam pedir faculdade. Vazio quando houve poucas entrevistas. */
  womenPay: PayRange | null;
}

interface StateMarket extends Market {
  /** De cada mil pessoas trabalhando, quantas estão em STEM. */
  density: number;
  /** Salário deles, para comparar. */
  menPay: PayRange | null;
  /** Quanto a mediana delas fica abaixo da deles, em %, e a margem de erro em pontos. */
  gap: { percent: number; margin: number } | null;
  /** A área com mais gente entre quem está em STEM, e quanto ela pesa, em %. */
  mainArea: { id: CircleId; share: number } | null;
  /** Contorno no mapa. */
  shape: string;
}

interface Growth {
  /** Variação do número de mulheres trabalhando em um ano, em %. */
  growth: number;
  growthMargin: number;
}

/** Gerado por dados/mercado.py com os microdados do IBGE. Não edite o JSON à mão. */
export const MARKET = data as {
  brazil: Market & Growth & { womenPay: PayRange; womenTechnicalPay: PayRange; menPay: PayRange };
  areas: Record<CircleId, Market & Growth & { womenPay: PayRange }>;
  states: Record<State, StateMarket>;
};

const UFS = Object.keys(MARKET.states) as State[];

/** Do estado com maior peso de STEM no trabalho ao menor. */
export const HOTTEST = [...UFS].sort((a, b) => MARKET.states[b].density - MARKET.states[a].density);

/** Onde a mediana delas é maior. Só estados com entrevistas suficientes. */
export const BEST_PAID = UFS.filter((uf) => MARKET.states[uf].womenPay)
  .sort((a, b) => MARKET.states[b].womenPay!.middle - MARKET.states[a].womenPay!.middle);

/** Onde a mediana delas fica mais perto da deles. */
export const SMALLEST_GAP = UFS.filter((uf) => MARKET.states[uf].gap)
  .sort((a, b) => MARKET.states[a].gap!.percent - MARKET.states[b].gap!.percent);

export function gapText(uf: State): string {
  const { gap } = MARKET.states[uf];
  if (!gap) return `O IBGE fez poucas entrevistas em ${STATES[uf]} para comparar`;
  if (gap.percent <= gap.margin) return 'A amostra não mostra diferença clara entre homens e mulheres';
  return `As mulheres ganham ${gap.percent}% menos do que os homens`;
}

/** O fim da régua dos gráficos de salário, em reais. */
export const PAY_SCALE = 15000;

/** Níveis de cor dentro das barras de salário, em reais. */
export const PAY_LEVELS = [
  { from: 0, color: '#fde6ed', label: 'até 3 mil' },
  { from: 3000, color: '#e6aec4', label: '3 a 6 mil' },
  { from: 6000, color: '#ad769f', label: '6 a 9 mil' },
  { from: 9000, color: '#604c80', label: '9 a 12 mil' },
  { from: 12000, color: '#14234f', label: '12 mil ou mais' },
];

/** Do menos aquecido ao mais aquecido. `from` é o menor valor de cada cor. */
export const HEAT = [
  { from: 0, color: '#fde6ed', label: 'até 24' },
  { from: 25, color: '#e6aec4', label: '25 a 34' },
  { from: 35, color: '#ad769f', label: '35 a 44' },
  { from: 45, color: '#604c80', label: '45 a 59' },
  { from: 60, color: '#14234f', label: '60 ou mais' },
];

/** Cores do mapa de salário delas, em reais. */
export const PAY_HEAT = [
  { from: 0, color: '#fde6ed', label: 'até 4.999' },
  { from: 5000, color: '#e6aec4', label: '5.000 a 5.499' },
  { from: 5500, color: '#ad769f', label: '5.500 a 5.999' },
  { from: 6000, color: '#604c80', label: '6.000 a 7.999' },
  { from: 8000, color: '#14234f', label: '8.000 ou mais' },
];

/** Cores do mapa da diferença, em %. Aqui o mais escuro é o mais igual. */
export const GAP_HEAT = [
  { from: 0, color: '#14234f', label: 'até 19%' },
  { from: 20, color: '#604c80', label: '20 a 24%' },
  { from: 25, color: '#ad769f', label: '25 a 34%' },
  { from: 35, color: '#e6aec4', label: '35 a 44%' },
  { from: 45, color: '#fde6ed', label: '45% ou mais' },
];

export const colorIn = (scale: typeof HEAT, value: number) => scale.filter((step) => value >= step.from).at(-1)!.color;

export const heatOf = (density: number) => HEAT.filter((step) => density >= step.from).at(-1)!;

export function growthText({ growth, growthMargin }: Growth): string {
  if (growthMargin > 10) return 'A amostra é pequena demais para dizer se o número delas mudou em um ano';
  if (Math.abs(growth) <= growthMargin) return 'O número delas ficou estável em um ano, dentro da margem de erro';
  return `O número delas ${growth > 0 ? 'cresceu' : 'encolheu'} ${Math.abs(Math.round(growth))}% em um ano`;
}
