import { CIRCLES } from '../data/circles.ts';
import { STATES } from '../data/initiatives.ts';
import { HOTTEST, MARKET } from '../data/market.ts';

/** Os cinco estados em que STEM mais pesa no trabalho. O mapa completo fica em /perspectivas/. */
export function MarketStrip() {
  return (
    <section id="mercado" className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Onde o mercado está mais aquecido</h2>
        <p className="mt-5 max-w-[38rem] text-xl">Os cinco estados com mais gente trabalhando em STEM, a cada mil pessoas ocupadas.</p>

        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5">
          {HOTTEST.slice(0, 5).map((uf, index) => {
            const { density, mainArea } = MARKET.states[uf];
            return (
              <li key={uf} className="flex items-baseline gap-x-5 border-t-2 border-rosa py-5 lg:block lg:pr-5">
                <span className="w-24 shrink-0 font-display text-6xl leading-none font-extrabold text-rosa">{density}</span>
                <span className="lg:mt-3 lg:block">
                  <strong className="block font-display text-2xl leading-tight">{index + 1}. {STATES[uf]}</strong>
                  {mainArea && <span className="text-base">{CIRCLES[mainArea.id].area} é {mainArea.share}% disso</span>}
                </span>
              </li>
            );
          })}
        </ol>

        <a href="./perspectivas/#mercado" className="button button-light mt-8">Abrir o mapa do mercado</a>
        <p className="mt-4 text-base">Conta quem já trabalha, não vagas abertas. Cálculo nosso com dados do IBGE, de outubro de 2025 a setembro de 2026.</p>
      </div>
    </section>
  );
}
