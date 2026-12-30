import { useState } from 'react';
import { AreaFilter } from '../components/AreaFilter.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { Menu } from '../components/Menu.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { SearchField } from '../components/SearchField.tsx';
import { SuggestWoman } from '../components/SuggestWoman.tsx';
import { WomanItem } from '../components/WomanItem.tsx';
import { WomenFilter } from '../components/WomenFilter.tsx';
import type { CircleId } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { circleOf, matchesPreferences, NO_PREFERENCES } from '../lib/pickWomen.ts';
import { renderPage } from '../lib/renderPage.tsx';
import { simplify } from '../lib/text.ts';

const A_TO_Z = [...WOMEN].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
const Z_TO_A = [...A_TO_Z].reverse();
const ORDERS = { az: 'Nome, de A a Z', za: 'Nome, de Z a A' };

function Women() {
  const [search, setSearch] = useState('');
  const [circleIds, setCircleIds] = useState<CircleId[]>([]);
  const [preferences, setPreferences] = useState(NO_PREFERENCES);
  const [order, setOrder] = useState<keyof typeof ORDERS>('az');

  const found = (order === 'za' ? Z_TO_A : A_TO_Z).filter(
    (woman) =>
      (circleIds.length === 0 || circleIds.includes(circleOf(woman)!)) &&
      matchesPreferences(woman, preferences) &&
      simplify(`${woman.name} ${woman.place} ${woman.note}`).includes(simplify(search)),
  );

  return (
    <>
      <PageHeader title="Conheça outras mulheres da área">
        <p className="mt-6 max-w-[38rem] text-xl">Reunimos {WOMEN.length} figuras públicas. Tem quem está começando, quem mudou de área, quem já chegou longe e quem abriu caminho. Seguimos procurando mais.</p>
        <p className="mt-4 max-w-[38rem]">Cada história tem uma fonte e, quando existe, um canal público para você acompanhar.</p>
        <a href="#sugerir" className="button mt-7">Sugerir uma mulher</a>
      </PageHeader>
      <main>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          <SearchField label="Nome, lugar ou assunto" value={search} onChange={setSearch} />
          <WomenFilter value={preferences} onChange={setPreferences} />
          <Menu label="Ordem" options={ORDERS} selected={[order]} onChange={([next]) => setOrder(next)} isSingle />
        </div>
        <AreaFilter selected={circleIds} onChange={setCircleIds} />
        <p role="status" className="mt-10 font-display text-3xl font-bold">{found.length === 1 ? '1 mulher' : `${found.length} mulheres`}</p>
        {found.length === 0 && <p className="mt-3">Ninguém com essa combinação na lista. Tire um filtro ou tente uma palavra como "Amazônia".</p>}
        <ul className="mt-8 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {found.map((woman) => <WomanItem key={woman.name} woman={woman} heading="h2" />)}
        </ul>
      </div>
        <SuggestWoman />
        <JoinInvite title="Acompanhe quem já está na sua área">Diga a sua área e o seu momento e veja histórias, grupos e vagas que combinam com você.</JoinInvite>
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<Women />);
