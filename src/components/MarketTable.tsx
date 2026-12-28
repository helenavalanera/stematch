import { STATES, type State } from '../data/initiatives.ts';
import { MARKET } from '../data/market.ts';
import { formatMoney } from '../lib/money.ts';

const ROWS = (Object.keys(MARKET.states) as State[]).sort((a, b) => MARKET.states[b].density - MARKET.states[a].density);

/** Os mesmos números do mapa, para quem prefere ler ou usa leitor de tela. */
export function MarketTable() {
  return (
    <details className="mt-12">
      <summary className="link cursor-pointer">Ver todos os estados em tabela</summary>
      <div role="region" aria-label="Tabela dos estados" tabIndex={0} className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left">
          <caption className="sr-only">Mercado de STEM por estado, do mais concentrado ao menos concentrado</caption>
          <thead>
            <tr className="border-b-2 border-marinho align-bottom">
              <th scope="col" className="py-3 pr-4">Estado</th>
              <th scope="col" className="py-3 pr-4">Em STEM, a cada mil</th>
              <th scope="col" className="py-3 pr-4">Mulheres, a cada 100</th>
              <th scope="col" className="py-3 pr-4">Mediana delas</th>
              <th scope="col" className="py-3">Mediana deles</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {ROWS.map((uf) => {
              const { density, womenShare, higherPay } = MARKET.states[uf];
              return (
                <tr key={uf} className="border-b border-marinho/30">
                  <th scope="row" className="py-2.5 pr-4 font-semibold">{STATES[uf]}</th>
                  <td className="pr-4">{density}</td>
                  <td className="pr-4">{womenShare}</td>
                  <td className="pr-4">{higherPay ? formatMoney(higherPay.women.middle) : 'Sem dados'}</td>
                  <td>{higherPay ? formatMoney(higherPay.men.middle) : 'Sem dados'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </details>
  );
}
