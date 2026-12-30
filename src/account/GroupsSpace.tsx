import { useState } from 'react';
import { StateSelect } from '../components/BrazilMap.tsx';
import { CommunityLogo } from '../components/CommunityLogo.tsx';
import { EventCalendar } from '../components/EventCalendar.tsx';
import { COMMUNITIES } from '../data/communities.ts';
import { INITIATIVES, INITIATIVE_KINDS, type State } from '../data/initiatives.ts';
import type { Profile } from './supabase.ts';
import { Tabs } from './Tabs.tsx';

const FILTERS = { online: 'Comunidades da sua área', near: 'Perto de você', events: 'Agenda' };
const STATE_KEY = 'stematch-estado';

function readState(): State {
  try {
    return (localStorage.getItem(STATE_KEY) as State) ?? 'SP';
  } catch {
    return 'SP';
  }
}

interface Group {
  name: string;
  tag: string;
  description: string;
  firstStep?: string;
  url: string;
}

export function GroupsSpace({ profile }: { profile: Profile }) {
  const [filter, setFilter] = useState<keyof typeof FILTERS>('online');
  const [uf, setUf] = useState(readState);

  const selectState = (next: State) => {
    setUf(next);
    try {
      localStorage.setItem(STATE_KEY, next);
    } catch {
      // Sem armazenamento, a escolha vale até fechar a página.
    }
  };

  // A mesma comunidade pode servir para mais de uma área.
  const online = [...new Map(profile.circles.flatMap((id) => COMMUNITIES[id]).map((item) => [item.name, item])).values()]
    .map((item): Group => ({ ...item, tag: item.inEnglish ? 'On-line, em inglês' : 'On-line, em português' }));
  const near = INITIATIVES.filter((item) => item.uf === uf).map((item): Group => ({ ...item, tag: INITIATIVE_KINDS[item.kind] }));

  return (
    <>
      <Tabs label="O que mostrar" options={FILTERS} selected={filter} onSelect={setFilter} />
      {filter === 'near' && <div className="mt-5"><StateSelect selected={uf} onSelect={selectState} /></div>}
      {filter === 'events' ? (
        <div className="panel mt-4"><EventCalendar /></div>
      ) : (
        <ul className="mt-4 grid gap-4 xl:grid-cols-2">
          {(filter === 'online' ? online : near).map(({ name, tag, description, firstStep, url }) => (
            <li key={name} className="panel flex flex-col items-start">
              <div className="mb-3"><CommunityLogo community={{ name, url }} /></div>
              <span className="rounded-md bg-rosa px-2.5 py-0.5 text-base font-semibold">{tag}</span>
              <h3 className="mt-3 text-2xl">{name}</h3>
              <p className="mt-1 mb-4">{description}{firstStep && <> <strong>Para começar:</strong> {firstStep}</>}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className="button button-small mt-auto">Conhecer o grupo<span className="sr-only"> {name} (abre em nova aba)</span></a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
