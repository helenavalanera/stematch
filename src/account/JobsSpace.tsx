import { useState } from 'react';
import { CHECKED_ON, KINDS, openOpportunities, type Kind } from '../data/opportunities.ts';
import { formatDate } from '../lib/dates.ts';
import { suggestionsFor } from '../lib/feed.ts';
import { JobSearch } from './JobSearch.tsx';
import { OpportunityCard } from './OpportunityCard.tsx';
import type { Profile } from './supabase.ts';
import { Tabs } from './Tabs.tsx';

const FILTERS = { forYou: 'Para você', ...KINDS, search: 'Como procurar' };

/** A curadoria dela primeiro; o resto da área, por tipo. */
export function JobsSpace({ profile }: { profile: Profile }) {
  const [filter, setFilter] = useState<keyof typeof FILTERS>('forYou');
  const items =
    filter === 'forYou' ? suggestionsFor(profile, undefined, 6)
    : filter === 'search' ? []
    : openOpportunities(filter as Kind, { circleIds: profile.circles, moment: profile.moment }).map((item) => ({ item, reasons: [] }));

  return (
    <>
      <Tabs label="Tipo de oportunidade" options={FILTERS} selected={filter} onSelect={setFilter} />
      {filter === 'search' ? (
        <JobSearch profile={profile} />
      ) : (
        <>
          <ul className="mt-4 grid items-start gap-4 xl:grid-cols-2">
            {items.map(({ item, reasons }) => (
              <li key={item.organization + item.title} className="panel h-full"><OpportunityCard item={item} reasons={reasons} /></li>
            ))}
          </ul>
          <p className="mt-5 text-base">Conferido em {formatDate(CHECKED_ON)}. Datas e regras mudam: confirme no site oficial.</p>
        </>
      )}
    </>
  );
}
