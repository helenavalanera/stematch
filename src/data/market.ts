import data from './market.json' with { type: 'json' };
import type { CircleId } from './cards.ts';
import type { State } from './initiatives.ts';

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

interface Growth {
  /** Variação do número de mulheres trabalhando em um ano, em %. */
  growth: number;
  growthMargin: number;
}

/** Gerado por dados/mercado.py com os microdados do IBGE. Não edite o JSON à mão. */
export const MARKET = data as {
  brazil: Market & Growth & { womenPay: PayRange; womenTechnicalPay: PayRange; menPay: PayRange };
  areas: Record<CircleId, Market & Growth & { womenPay: PayRange }>;
  /** `density`: de cada mil pessoas trabalhando, quantas estão em STEM. `shape`: contorno no mapa. */
  states: Record<State, Market & { density: number; shape: string }>;
};

/** O fim da régua dos gráficos de salário, em reais. */
export const PAY_SCALE = 15000;

/** Do menos aquecido ao mais aquecido. `from` é o menor valor de cada cor. */
export const HEAT = [
  { from: 0, color: '#fde6ed', label: 'até 24' },
  { from: 25, color: '#e6aec4', label: '25 a 34' },
  { from: 35, color: '#ad769f', label: '35 a 44' },
  { from: 45, color: '#604c80', label: '45 a 59' },
  { from: 60, color: '#14234f', label: '60 ou mais' },
];

export const heatOf = (density: number) => HEAT.filter((step) => density >= step.from).at(-1)!;

export function growthText({ growth, growthMargin }: Growth): string {
  if (growthMargin > 10) return 'A amostra é pequena demais para dizer se o número delas mudou em um ano';
  if (Math.abs(growth) <= growthMargin) return 'O número delas ficou estável em um ano, dentro da margem de erro';
  return `O número delas ${growth > 0 ? 'cresceu' : 'encolheu'} ${Math.abs(Math.round(growth))}% em um ano`;
}
