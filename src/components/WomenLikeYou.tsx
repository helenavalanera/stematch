import { useRef, useState } from 'react';
import type { Answer, CircleId } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { NO_PREFERENCES, pickWomen, type WomenPreferences } from '../lib/pickWomen.ts';
import { WomanItem } from './WomanItem.tsx';
import { WomenFilter } from './WomenFilter.tsx';

/** Mulheres reais do mesmo círculo, em lugares e momentos de carreira diferentes. */
export function WomenLikeYou({ circleId, answers }: { circleId: CircleId; answers: Answer[] }) {
  const [preferences, setPreferences] = useState(NO_PREFERENCES);
  const [seen, setSeen] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);

  const women = pickWomen(WOMEN, circleId, answers, { preferences, seen });
  const next = [...seen, ...women.map((woman) => woman.name)];
  const hasMore = pickWomen(WOMEN, circleId, answers, { preferences, seen: next, amount: 1 }).length > 0;

  const choose = (value: WomenPreferences) => {
    setPreferences(value);
    setSeen([]);
  };

  const showNext = () => {
    setSeen(hasMore ? next : []);
    list.current?.focus();
  };

  return (
    <section id="parecidas" className="bg-rosa px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Elas estão no seu círculo</h2>
        <p className="mt-5 max-w-[36rem] text-xl">Figuras públicas de lugares e momentos diferentes. Procure uma história parecida com a sua e acompanhe o trabalho dela.</p>

        <div className="mt-8 grid max-w-[44rem] gap-5 sm:grid-cols-2"><WomenFilter value={preferences} onChange={choose} /></div>

        <div ref={list} tabIndex={-1} role="group" aria-label="Mulheres do seu círculo" className="mt-12">
          {women.length === 0 && <p>Ainda não temos alguém assim no seu círculo. Tente outra opção.</p>}
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {women.map((woman) => <WomanItem key={woman.name} woman={woman} heading="h3" />)}
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3">
          {women.length > 0 && <button type="button" className="button" onClick={showNext}>{hasMore ? 'Ver outras mulheres' : 'Voltar ao começo'}</button>}
          <a href="./mulheres/" className="link">Conhecer outras mulheres da área</a>
          <a href="#comunidades" className="link">Encontrar comunidades</a>
        </div>
      </div>
    </section>
  );
}
