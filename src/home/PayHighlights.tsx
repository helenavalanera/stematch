import type { ReactNode } from 'react';
import { STATES, type State } from '../data/initiatives.ts';
import { BEST_PAID, MARKET, SMALLEST_GAP } from '../data/market.ts';
import { formatMoney } from '../lib/money.ts';

/** Onde elas ganham mais e onde a diferença para eles é menor. */
export function PayHighlights() {
  return (
    <section id="salarios" className="px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[20ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Quanto elas ganham em cada estado</h2>
        <p className="mt-5 max-w-[38rem] text-xl">Salário mediano por mês, em cargos de STEM que costumam pedir faculdade.</p>

        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <Ranking title="Onde as mulheres ganham mais" states={BEST_PAID.slice(0, 3)}>
            {(uf) => formatMoney(MARKET.states[uf].womenPay!.middle)}
          </Ranking>
          <Ranking title="Menor diferença entre homens e mulheres" states={SMALLEST_GAP.slice(0, 3)}>
            {(uf) => <>{MARKET.states[uf].gap!.percent}% <span className="font-sans text-base font-normal">± {MARKET.states[uf].gap!.margin} pontos</span></>}
          </Ranking>
        </div>

        <a href="./perspectivas/#salarios" className="button mt-10">Comparar os salários no mapa</a>
        <p className="mt-4 max-w-[46rem] text-base">É uma pesquisa por amostra. O número depois de ± é a margem de erro: estados próximos podem trocar de lugar.</p>
      </div>
    </section>
  );
}

function Ranking({ title, states, children }: { title: string; states: State[]; children: (uf: State) => ReactNode }) {
  return (
    <div>
      <h3 className="text-3xl">{title}</h3>
      <ol className="mt-5 border-b-2 border-marinho">
        {states.map((uf) => (
          <li key={uf} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t-2 border-marinho py-4">
            <span className="text-xl">{STATES[uf]}</span>
            <span className="font-display text-3xl font-bold">{children(uf)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
