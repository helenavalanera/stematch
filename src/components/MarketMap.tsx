import { useState } from 'react';
import { STATES, type State } from '../data/initiatives.ts';
import { HEAT, MARKET, heatOf } from '../data/market.ts';
import { BrazilMap, StateSelect } from './BrazilMap.tsx';
import { PayChart } from './PayChart.tsx';

const RANKING = (Object.keys(MARKET.states) as State[]).sort((a, b) => MARKET.states[b].density - MARKET.states[a].density);

/** Mapa de calor do mercado. Dá para escolher o estado no mapa ou na lista. */
export function MarketMap() {
  const [selected, setSelected] = useState<State>('SP');
  const state = MARKET.states[selected];

  return (
    <div className="mt-10 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <BrazilMap
          selected={selected}
          onSelect={setSelected}
          label="Mapa de calor do Brasil. Os valores de cada estado estão na tabela abaixo."
          colorOf={(uf) => heatOf(MARKET.states[uf].density).color}
          hintOf={(uf) => `${MARKET.states[uf].density} em cada mil`}
        />
        <p className="mt-4 font-semibold">Pessoas em STEM a cada mil trabalhando</p>
        <ul className="mt-2 grid max-w-[36rem] grid-cols-5 text-sm sm:text-base">
          {HEAT.map(({ color, label }) => (
            <li key={color}><span className="block h-4 border-y-2 border-marinho" style={{ background: color }} />{label}</li>
          ))}
        </ul>
      </div>

      <div>
        <StateSelect selected={selected} onSelect={setSelected} />
        <div role="status" className="mt-8">
          <h3 className="text-[clamp(2.25rem,5vw,3.5rem)]">{STATES[selected]}</h3>
          <p className="mt-3 text-xl">
            De cada mil pessoas trabalhando, <strong>{state.density}</strong> estão em STEM. É o {RANKING.findIndex((uf) => MARKET.states[uf].density === state.density) + 1}º mercado mais concentrado do país.
          </p>
          <p className="mt-3">São <strong>{state.women.toLocaleString('pt-BR')} mulheres</strong>, {state.womenShare} a cada 100 pessoas nessas áreas.</p>
        </div>
        <h4 className="mt-8 mb-3 font-display text-2xl font-bold">Quanto elas ganham em cargos de nível superior</h4>
        {state.womenPay ? <PayChart pay={state.womenPay} /> : <p>O IBGE entrevistou poucas mulheres dessas áreas aqui. Mostrar um valor seria chute, então preferimos deixar em branco.</p>}
      </div>
    </div>
  );
}
