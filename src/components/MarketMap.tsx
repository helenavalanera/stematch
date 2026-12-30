import { useState } from 'react';
import { CIRCLES } from '../data/circles.ts';
import { STATES, type State } from '../data/initiatives.ts';
import { HEAT, HOTTEST, MARKET, heatOf } from '../data/market.ts';
import { BrazilMap, StateSelect } from './BrazilMap.tsx';
import { HeatLegend } from './HeatLegend.tsx';

/** Mapa de calor do mercado. Dá para escolher o estado no top 5, no mapa ou na lista. */
export function MarketMap() {
  const [selected, setSelected] = useState<State>(HOTTEST[0]);
  const { density, women, womenShare, mainArea } = MARKET.states[selected];

  return (
    <>
      <div role="group" aria-label="Os cinco estados mais aquecidos" className="mt-9 flex flex-wrap gap-2.5">
        {HOTTEST.slice(0, 5).map((uf, index) => (
          <button
            key={uf}
            type="button"
            aria-pressed={uf === selected}
            onClick={() => setSelected(uf)}
            className="min-h-11 rounded-full border-2 border-marinho px-5 font-display text-lg font-semibold aria-pressed:bg-marinho aria-pressed:text-white"
          >
            {index + 1}. {STATES[uf]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <BrazilMap
            selected={selected}
            onSelect={setSelected}
            label="Mapa de calor do Brasil. Os valores de cada estado estão na tabela abaixo."
            colorOf={(uf) => heatOf(MARKET.states[uf].density).color}
            hintOf={(uf) => `${MARKET.states[uf].density} em cada mil`}
          />
          <HeatLegend title="Pessoas em STEM a cada mil trabalhando" scale={HEAT} />
        </div>

        <div>
          <StateSelect selected={selected} onSelect={setSelected} />
          <div role="status" className="mt-8">
            <h3 className="text-[clamp(2.25rem,5vw,3.5rem)]">{STATES[selected]}</h3>
            <p className="mt-3 text-xl">
              De cada mil pessoas trabalhando, <strong>{density}</strong> estão em STEM. É o {HOTTEST.findIndex((uf) => MARKET.states[uf].density === density) + 1}º mercado mais concentrado do país.
            </p>
            {mainArea && (
              <>
                <h4 className="mt-6 font-display text-2xl font-bold">O que puxa este mercado</h4>
                <p className="mt-2">
                  {CIRCLES[mainArea.id].area} reúne <strong>{mainArea.share}%</strong> de quem está em STEM aqui.
                  {mainArea.id === 'ada' && ' É o único estado em que computação passa engenharia.'}
                </p>
                <a href={`../carreiras/#${mainArea.id}`} className="link">Ver carreiras em {CIRCLES[mainArea.id].area.toLowerCase()}</a>
              </>
            )}
            <p className="mt-4">São <strong>{women.toLocaleString('pt-BR')} mulheres</strong>, {womenShare} a cada 100 pessoas nessas áreas.</p>
          </div>
        </div>
      </div>
    </>
  );
}
