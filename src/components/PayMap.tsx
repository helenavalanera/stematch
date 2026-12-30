import { useState } from 'react';
import { STATES, type State } from '../data/initiatives.ts';
import { BEST_PAID, GAP_HEAT, MARKET, PAY_HEAT, SMALLEST_GAP, colorIn, gapText } from '../data/market.ts';
import { formatMoney } from '../lib/money.ts';
import { BrazilMap, StateSelect } from './BrazilMap.tsx';
import { HeatLegend, NO_DATA_COLOR } from './HeatLegend.tsx';
import { PayChart } from './PayChart.tsx';

const VIEWS = {
  pay: {
    tab: 'Onde as mulheres ganham mais',
    legend: 'Salário mediano das mulheres, em reais por mês',
    scale: PAY_HEAT,
    ranking: BEST_PAID,
    valueOf: (uf: State) => MARKET.states[uf].womenPay?.middle,
    show: (value: number) => formatMoney(value),
  },
  gap: {
    tab: 'Menor diferença entre homens e mulheres',
    legend: 'Quanto as mulheres ganham a menos do que os homens',
    scale: GAP_HEAT,
    ranking: SMALLEST_GAP,
    valueOf: (uf: State) => MARKET.states[uf].gap?.percent,
    show: (value: number) => `${value}% a menos`,
  },
};

type View = keyof typeof VIEWS;

/** O salário delas e a diferença para o deles, por estado, em cargos de nível superior. */
export function PayMap() {
  const [viewId, setViewId] = useState<View>('pay');
  const [selected, setSelected] = useState<State>(BEST_PAID[0]);
  const view = VIEWS[viewId];
  const { womenPay, menPay, gap } = MARKET.states[selected];

  return (
    <div className="mt-9">
      <div role="group" aria-label="O que o mapa mostra" className="flex flex-wrap gap-2.5">
        {(Object.keys(VIEWS) as View[]).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === viewId}
            onClick={() => setViewId(id)}
            className="min-h-11 rounded-full border-2 border-marinho bg-white px-5 py-1.5 font-display text-lg font-semibold aria-pressed:bg-marinho aria-pressed:text-white"
          >
            {VIEWS[id].tab}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <BrazilMap
            selected={selected}
            onSelect={setSelected}
            border="#ad769f"
            label={`${view.legend}, por estado. Os valores estão na tabela abaixo.`}
            colorOf={(uf) => {
              const value = view.valueOf(uf);
              return value === undefined ? NO_DATA_COLOR : colorIn(view.scale, value);
            }}
            hintOf={(uf) => {
              const value = view.valueOf(uf);
              return value === undefined ? 'sem dados suficientes' : view.show(value);
            }}
          />
          <HeatLegend title={view.legend} scale={view.scale} hasEmpty />
        </div>

        <div>
          <p className="font-semibold">{view.tab}</p>
          <ol className="mt-2 mb-8 border-b-2 border-marinho">
            {view.ranking.slice(0, 5).map((uf) => (
              <li key={uf} className="flex justify-between gap-4 border-t-2 border-marinho py-2.5">
                <span>{STATES[uf]}</span><strong>{view.show(view.valueOf(uf)!)}</strong>
              </li>
            ))}
          </ol>

          <StateSelect selected={selected} onSelect={setSelected} />
          <div role="status" className="mt-6">
            <h3 className="mb-3 text-4xl">{STATES[selected]}</h3>
            {womenPay ? <PayChart pay={womenPay} /> : <p>Poucas mulheres dessas áreas foram entrevistadas aqui. Preferimos deixar em branco a mostrar um valor pouco confiável.</p>}
            {womenPay && menPay && gap && (
              <p className="mt-4">A mediana dos homens é {formatMoney(menPay.middle)}. <strong>{gapText(selected)}</strong>, com margem de erro de {gap.margin} pontos.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
