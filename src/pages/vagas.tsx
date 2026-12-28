import { useState } from 'react';
import { AreaFilter } from '../components/AreaFilter.tsx';
import { Explore } from '../components/Explore.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { OpportunityList } from '../components/OpportunityList.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import type { CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { CHECKED_ON, KINDS, type Kind } from '../data/opportunities.ts';
import { formatDate } from '../lib/dates.ts';
import { renderPage } from '../lib/renderPage.tsx';

const ALL = TIMELINE.map(({ id }) => id);

function Jobs() {
  const [circleIds, setCircleIds] = useState<CircleId[]>([]);

  return (
    <>
      <PageHeader title="Vagas, bolsas e cursos">
        <p className="mt-6 max-w-[38rem] text-xl">Use esta página para dar o próximo passo: escolha a sua área e abra o link oficial. O que tem prazo some daqui quando encerra.</p>
      </PageHeader>
      <main>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <p>Conferido em {formatDate(CHECKED_ON)}. Datas e regras mudam: confirme no site oficial.</p>
          <AreaFilter selected={circleIds} onChange={setCircleIds} />
          {(Object.keys(KINDS) as Kind[]).map((kind) => (
            <section key={kind} className="mt-14 border-t-2 border-marinho pt-7">
              <h2 className="text-4xl sm:text-5xl">{KINDS[kind]}</h2>
              <OpportunityList kind={kind} circleIds={circleIds.length > 0 ? circleIds : ALL} />
            </section>
          ))}
        </div>
        <JoinInvite>Com o cadastro, as oportunidades da sua área e do seu momento aparecem primeiro.</JoinInvite>
        <Explore current="vagas/" />
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<Jobs />);
