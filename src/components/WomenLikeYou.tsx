import { useRef, useState } from 'react';
import { CARDS, type Answer } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { pickWomen, type Preference } from '../lib/pickWomen.ts';
import { WomanItem } from './WomanItem.tsx';
import { WomenFilter } from './WomenFilter.tsx';

/** Centro do resultado: mulheres reais, de áreas que combinam com o que ela marcou nos cards. */
export function WomenLikeYou({ answers }: { answers: Answer[] }) {
  const [preference, setPreference] = useState<Preference>();
  const [seen, setSeen] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);

  const women = pickWomen(WOMEN, answers, { preference, seen });
  const next = [...seen, ...women.map((woman) => woman.name)];
  const hasMore = pickWomen(WOMEN, answers, { preference, seen: next, amount: 1 }).length > 0;
  const cards = CARDS.filter((card) => women.some((woman) => woman.interest === card.interest));

  const choose = (value: Preference | undefined) => {
    setPreference(value);
    setSeen([]);
  };

  const showNext = () => {
    setSeen(hasMore ? next : []);
    list.current?.focus();
  };

  return (
    <section id="parecidas" className="bg-rosa px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Estas mulheres já fazem parte</h2>
        <p className="mt-5 max-w-[38rem] text-xl">Escolhemos pelas áreas que combinam com suas respostas, em lugares e momentos de carreira diferentes. Procure quem tem algo de você e acompanhe o trabalho dela.</p>

        <div className="mt-8 max-w-[22rem]"><WomenFilter value={preference} onChange={choose} /></div>

        <div ref={list} tabIndex={-1} role="group" aria-label="Mulheres que combinam com suas respostas" className="mt-12 space-y-12">
          {women.length === 0 && <p>Ainda não temos alguém assim na lista para o que você marcou. Tente outra opção.</p>}
          {cards.map((card) => (
            <div key={card.interest} className="grid gap-x-12 gap-y-6 border-t-2 border-marinho pt-6 lg:grid-cols-[16rem_1fr]">
              <div>
                <p>Você marcou</p>
                <h3 className="text-2xl">{card.interest}</h3>
                <p className="mt-3">{card.bridge}</p>
              </div>
              <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                {women.filter((woman) => woman.interest === card.interest).map((woman) => <WomanItem key={woman.name} woman={woman} heading="h4" />)}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3">
          {women.length > 0 && <button type="button" className="button" onClick={showNext}>{hasMore ? 'Ver outras mulheres' : 'Voltar ao começo'}</button>}
          <a href="./mulheres/" className="link">Conhecer as 200</a>
        </div>
      </div>
    </section>
  );
}
