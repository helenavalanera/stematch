import { useState } from 'react';
import { Chip } from '../account/fields.tsx';
import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { WomanItem } from '../components/WomanItem.tsx';
import type { CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { WOMEN } from '../data/women.ts';
import { renderPage } from '../lib/renderPage.tsx';

/** Ignora acentos e maiúsculas: "niede" encontra "Niède". */
const simplify = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function Women() {
  const [search, setSearch] = useState('');
  const [circleIds, setCircleIds] = useState<CircleId[]>([]);

  const toggle = (id: CircleId) =>
    setCircleIds((current) => (current.includes(id) ? current.filter((other) => other !== id) : [...current, id]));

  const found = WOMEN.filter(
    (woman) =>
      (circleIds.length === 0 || circleIds.includes(woman.circleId)) &&
      simplify(`${woman.name} ${woman.country} ${woman.note}`).includes(simplify(search.trim())),
  );

  return (
    <>
      <PageHeader title="200 mulheres que já fazem parte">
        <p className="mt-6 max-w-[38rem] text-xl">Além de Ada, Bertha, Enedina e Katherine, estas mulheres abriram caminho em STEM. Cada história tem uma fonte para você continuar.</p>
      </PageHeader>
      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
        <label htmlFor="busca" className="font-semibold">Buscar por nome, país ou assunto</label>
        <input
          id="busca"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="mt-1 block w-full max-w-[30rem] rounded-2xl border-2 border-marinho bg-white px-4 py-3"
        />
        <fieldset className="mt-6">
          <legend className="font-semibold">Área</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {TIMELINE.map((circle) => (
              <Chip key={circle.id} checked={circleIds.includes(circle.id)} onChange={() => toggle(circle.id)}>{circle.area}</Chip>
            ))}
          </div>
        </fieldset>
        <p role="status" className="mt-10 font-display text-3xl font-bold">{found.length === 1 ? '1 mulher' : `${found.length} mulheres`}</p>
        {found.length === 0 && <p className="mt-3">Ninguém com esse termo na lista. Tente um nome, um país ou uma palavra como "Nobel".</p>}
        <ul className="mt-8 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {found.map((woman) => <WomanItem key={woman.name} woman={woman} />)}
        </ul>
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<Women />);
