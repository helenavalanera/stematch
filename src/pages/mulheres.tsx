import { useState } from 'react';
import { Chip } from '../components/Chip.tsx';
import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { WomanItem } from '../components/WomanItem.tsx';
import { WomenFilter } from '../components/WomenFilter.tsx';
import { CARDS, type CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { WOMEN } from '../data/women.ts';
import { matchesPreference, type Preference } from '../lib/pickWomen.ts';
import { renderPage } from '../lib/renderPage.tsx';

/** Ignora acentos e maiúsculas: "niede" encontra "Niède". */
const simplify = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const circleOf = new Map(CARDS.map((card) => [card.interest, card.circleId]));

function Women() {
  const [search, setSearch] = useState('');
  const [circleIds, setCircleIds] = useState<CircleId[]>([]);
  const [preference, setPreference] = useState<Preference>();

  const toggle = (id: CircleId) =>
    setCircleIds((current) => (current.includes(id) ? current.filter((other) => other !== id) : [...current, id]));

  const found = WOMEN.filter(
    (woman) =>
      (circleIds.length === 0 || circleIds.includes(circleOf.get(woman.interest)!)) &&
      (!preference || matchesPreference(woman, preference)) &&
      simplify(`${woman.name} ${woman.place} ${woman.note}`).includes(simplify(search.trim())),
  );

  return (
    <>
      <PageHeader title="200 mulheres que já fazem parte">
        <p className="mt-6 max-w-[38rem] text-xl">Quem está começando, quem mudou de área, quem já chegou longe e quem abriu caminho. Cada história tem uma fonte e, quando existe, um canal público para você acompanhar.</p>
      </PageHeader>
      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
        <div className="grid max-w-[56rem] gap-x-8 gap-y-5 md:grid-cols-2">
          <div>
            <label htmlFor="busca" className="font-semibold">Buscar por nome, lugar ou assunto</label>
            <input
              id="busca"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="mt-1 block min-h-13 w-full rounded-2xl border-2 border-marinho bg-white px-4"
            />
          </div>
          <WomenFilter value={preference} onChange={setPreference} />
        </div>
        <fieldset className="mt-6">
          <legend className="font-semibold">Área</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {TIMELINE.map((circle) => (
              <Chip key={circle.id} checked={circleIds.includes(circle.id)} onChange={() => toggle(circle.id)}>{circle.area}</Chip>
            ))}
          </div>
        </fieldset>
        <p role="status" className="mt-10 font-display text-3xl font-bold">{found.length === 1 ? '1 mulher' : `${found.length} mulheres`}</p>
        {found.length === 0 && <p className="mt-3">Ninguém com essa combinação na lista. Tire um filtro ou tente uma palavra como "Amazônia".</p>}
        <ul className="mt-8 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {found.map((woman) => <WomanItem key={woman.name} woman={woman} heading="h2" />)}
        </ul>
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<Women />);
