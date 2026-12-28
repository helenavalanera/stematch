import { useState } from 'react';
import { AreaFilter } from '../components/AreaFilter.tsx';
import { Explore } from '../components/Explore.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { SearchField } from '../components/SearchField.tsx';
import { SuggestWoman } from '../components/SuggestWoman.tsx';
import { WomanItem } from '../components/WomanItem.tsx';
import { WomenFilter } from '../components/WomenFilter.tsx';
import type { CircleId } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { circleOf, matchesPreference, type Preference } from '../lib/pickWomen.ts';
import { renderPage } from '../lib/renderPage.tsx';
import { simplify } from '../lib/text.ts';

const A_TO_Z = [...WOMEN].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
const Z_TO_A = [...A_TO_Z].reverse();

function Women() {
  const [search, setSearch] = useState('');
  const [circleIds, setCircleIds] = useState<CircleId[]>([]);
  const [preference, setPreference] = useState<Preference>();
  const [isReversed, setIsReversed] = useState(false);

  const found = (isReversed ? Z_TO_A : A_TO_Z).filter(
    (woman) =>
      (circleIds.length === 0 || circleIds.includes(circleOf(woman)!)) &&
      (!preference || matchesPreference(woman, preference)) &&
      simplify(`${woman.name} ${woman.place} ${woman.note}`).includes(simplify(search)),
  );

  return (
    <>
      <PageHeader title="Conheça outras mulheres da área">
        <p className="mt-6 max-w-[38rem] text-xl">Separamos {WOMEN.length} mulheres para você se inspirar e seguimos buscando novas. Todas são figuras públicas: tem quem está começando, quem mudou de área, quem já chegou longe e quem abriu caminho.</p>
        <p className="mt-4 max-w-[38rem]">Cada história tem uma fonte e, quando existe, um canal público para você acompanhar. <a href="#sugerir" className="underline">Sugira alguém</a>.</p>
      </PageHeader>
      <main>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-[1.3fr_1.3fr_1fr]">
          <SearchField label="Buscar por nome, lugar ou assunto" value={search} onChange={setSearch} />
          <WomenFilter value={preference} onChange={setPreference} />
          <label className="block font-semibold">
            Ordem
            <select value={isReversed ? 'za' : 'az'} onChange={(event) => setIsReversed(event.target.value === 'za')} className="mt-1 block min-h-13 w-full rounded-2xl border-2 border-marinho bg-white px-4 font-normal">
              <option value="az">Nome, de A a Z</option>
              <option value="za">Nome, de Z a A</option>
            </select>
          </label>
        </div>
        <AreaFilter selected={circleIds} onChange={setCircleIds} />
        <p role="status" className="mt-10 font-display text-3xl font-bold">{found.length === 1 ? '1 mulher' : `${found.length} mulheres`}</p>
        {found.length === 0 && <p className="mt-3">Ninguém com essa combinação na lista. Tire um filtro ou tente uma palavra como "Amazônia".</p>}
        <ul className="mt-8 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {found.map((woman) => <WomanItem key={woman.name} woman={woman} heading="h2" />)}
        </ul>
      </div>
        <SuggestWoman />
        <JoinInvite>Com o cadastro, você conhece mulheres da sua área que estão no mesmo momento que você.</JoinInvite>
        <Explore current="mulheres/" />
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<Women />);
