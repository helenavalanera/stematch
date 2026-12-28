import { useState } from 'react';
import { AreaFilter } from '../components/AreaFilter.tsx';
import { Explore } from '../components/Explore.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { SearchField } from '../components/SearchField.tsx';
import type { CircleId } from '../data/cards.ts';
import { TERMS } from '../data/terms.ts';
import { renderPage } from '../lib/renderPage.tsx';
import { simplify } from '../lib/text.ts';

function Dictionary() {
  const [search, setSearch] = useState('');
  const [circleIds, setCircleIds] = useState<CircleId[]>([]);

  const found = TERMS.filter(
    (term) =>
      (circleIds.length === 0 || circleIds.includes(term.circleId)) &&
      simplify(`${term.name} ${term.meaning}`).includes(simplify(search)),
  );

  return (
    <>
      <PageHeader title="Dicionário descomplicado">
        <p className="mt-6 max-w-[36rem] text-xl">Use esta página quando uma palavra travar a leitura de uma vaga ou de uma aula. Cada uma tem um exemplo do dia a dia.</p>
        <p className="mt-4 max-w-[36rem]">As mais procuradas vêm primeiro. A ordem segue as visitas a cada assunto na Wikipédia em português, em novembro de 2026.</p>
      </PageHeader>
      <main>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
        <div className="max-w-[32rem]"><SearchField label="Buscar uma palavra" value={search} onChange={setSearch} /></div>
        <AreaFilter selected={circleIds} onChange={setCircleIds} />
        <p role="status" className="mt-8 font-semibold">{found.length === 1 ? '1 palavra' : `${found.length} palavras`}</p>
        {found.length === 0 && (
          <p className="mt-3">
            Essa ainda não está aqui. <a className="underline" href="https://github.com/helenavalanera/stematch/issues">Sugira a palavra</a>.
          </p>
        )}
        <dl className="mt-6 border-b-2 border-marinho">
          {found.map((term) => (
            <div key={term.name} className="grid gap-x-12 gap-y-2 border-t-2 border-marinho py-7 lg:grid-cols-[1fr_1.4fr]">
              <dt className="font-display text-3xl leading-tight font-bold sm:text-4xl">{term.name}</dt>
              <dd className="max-w-[40rem]">
                <p className="text-xl">{term.meaning}</p>
                <p className="mt-2"><strong>No dia a dia:</strong> {term.example}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
        <JoinInvite>Com o cadastro, você vê vagas da sua área já sabendo o que as palavras querem dizer.</JoinInvite>
        <Explore current="dicionario/" />
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<Dictionary />);
