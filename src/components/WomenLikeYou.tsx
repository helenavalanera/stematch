import { useState } from 'react';
import type { Answer, CircleId } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { pickWomen } from '../lib/pickWomen.ts';
import { WomanItem } from './WomanItem.tsx';

/** Parte do resultado: mais mulheres dos círculos encontrados, além das quatro principais. */
export function WomenLikeYou({ answers, circleIds }: { answers: Answer[]; circleIds: CircleId[] }) {
  const [page, setPage] = useState(0);

  return (
    <div className="mx-auto mt-16 max-w-7xl sm:mt-24">
      <h3 className="text-3xl sm:text-4xl">Quem mais está nesse círculo</h3>
      <ul aria-live="polite" className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-3">
        {pickWomen(WOMEN, circleIds, answers, page).map((woman) => <WomanItem key={woman.name} woman={woman} />)}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
        <button type="button" className="button button-light" onClick={() => setPage(page + 1)}>Ver outras três</button>
        <a href="./mulheres/" className="link">Conhecer as 200</a>
      </div>
    </div>
  );
}
