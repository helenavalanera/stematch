import { useState } from 'react';
import { STATES, type State } from '../data/initiatives.ts';
import { HEAT, MARKET, heatOf } from '../data/market.ts';
import { PayChart } from './PayChart.tsx';

const RANKING = (Object.keys(MARKET.states) as State[]).sort((a, b) => MARKET.states[b].density - MARKET.states[a].density);
const BY_NAME = [...RANKING].sort((a, b) => STATES[a].localeCompare(STATES[b], 'pt-BR'));

/** Mapa de calor do mercado. Dá para escolher o estado no mapa ou na lista. */
export function MarketMap() {
  const [selected, setSelected] = useState<State>('SP');
  const state = MARKET.states[selected];

  return (
    <div className="mt-10 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <svg viewBox="-4 -4 776 796" role="img" aria-label="Mapa de calor do Brasil. Os valores de cada estado estão na tabela abaixo." className="w-full max-w-[40rem]">
          {/* O estado escolhido vem por último, para o contorno dele ficar por cima. */}
          {[...RANKING.filter((uf) => uf !== selected), selected].map((uf) => (
            <path
              key={uf}
              d={MARKET.states[uf].shape}
              fill={heatOf(MARKET.states[uf].density).color}
              stroke={uf === selected ? '#14234f' : 'white'}
              strokeWidth={uf === selected ? 7 : 2.5}
              strokeLinejoin="round"
              className="cursor-pointer transition-opacity hover:opacity-75"
              onClick={() => setSelected(uf)}
            >
              <title>{`${STATES[uf]}: ${MARKET.states[uf].density} em cada mil`}</title>
            </path>
          ))}
        </svg>
        <p className="mt-4 font-semibold">Pessoas em STEM a cada mil trabalhando</p>
        <ul className="mt-2 grid max-w-[36rem] grid-cols-5 text-sm sm:text-base">
          {HEAT.map(({ color, label }) => (
            <li key={color}><span className="block h-4 border-y-2 border-marinho" style={{ background: color }} />{label}</li>
          ))}
        </ul>
      </div>

      <div>
        <label className="block max-w-[22rem] font-semibold">
          Escolha um estado
          <select value={selected} onChange={(event) => setSelected(event.target.value as State)} className="mt-1 block min-h-13 w-full rounded-2xl border-2 border-marinho bg-white px-4 font-normal">
            {BY_NAME.map((uf) => <option key={uf} value={uf}>{STATES[uf]}</option>)}
          </select>
        </label>
        <div role="status" className="mt-8">
          <h3 className="text-[clamp(2.25rem,5vw,3.5rem)]">{STATES[selected]}</h3>
          <p className="mt-3 text-xl">
            De cada mil pessoas trabalhando, <strong>{state.density}</strong> estão em STEM. É o {RANKING.findIndex((uf) => MARKET.states[uf].density === state.density) + 1}º mercado mais concentrado do país.
          </p>
          <p className="mt-3">De cada 100 pessoas nessas áreas, <strong>{state.womenShare}</strong> são mulheres.</p>
        </div>
        <h4 className="mt-8 mb-3 font-display text-2xl font-bold">Salário em cargos de nível superior</h4>
        {state.higherPay ? <PayChart pay={state.higherPay} /> : <p>O IBGE entrevistou poucas pessoas dessas áreas aqui. Mostrar um valor seria chute, então preferimos deixar em branco.</p>}
      </div>
    </div>
  );
}
