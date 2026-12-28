import data from './market.json' with { type: 'json' };
import type { CircleId } from './cards.ts';
import type { State } from './initiatives.ts';

/** Um quarto ganha até `low`, metade ganha até `middle` e três quartos ganham até `high`. */
export interface PayRange {
  low: number;
  middle: number;
  high: number;
}

export interface PayComparison {
  women: PayRange;
  men: PayRange;
  /** Quanto a mediana delas fica abaixo da deles, em %. */
  gap: number;
  /** Falso quando a diferença cabe na margem de erro da pesquisa. */
  isClear: boolean;
}

interface Market {
  workers: number;
  /** De cada cem pessoas, quantas são mulheres. */
  womenShare: number;
  /** Cargos que costumam pedir faculdade. Vazio quando houve poucas entrevistas. */
  higherPay: PayComparison | null;
}

interface Growth {
  /** Variação do número de pessoas trabalhando em um ano, em %. */
  growth: number;
  growthMargin: number;
}

interface Density {
  /** De cada mil pessoas trabalhando, quantas estão em STEM. */
  density: number;
}

/** Gerado por dados/mercado.py com os microdados do IBGE. Não edite o JSON à mão. */
export const MARKET = data as {
  brazil: Market & Growth & Density & { technicalPay: PayComparison };
  areas: Record<CircleId, Market & Growth>;
  states: Record<State, Market & Density & { shape: string }>;
};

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
  if (Math.abs(growth) <= growthMargin) return 'O número ficou estável em um ano, dentro da margem de erro';
  return `${growth > 0 ? 'Cresceu' : 'Encolheu'} ${Math.abs(Math.round(growth))}% em um ano`;
}
