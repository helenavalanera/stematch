import type { CircleId } from '../data/cards.ts';
import { openOpportunities, suitsMoment, type Kind } from '../data/opportunities.ts';
import type { Moment } from '../data/profileOptions.ts';
import { formatDate } from '../lib/dates.ts';
import { ExternalLink } from './ExternalLink.tsx';
import { KindTag } from './KindTag.tsx';

interface OpportunityListProps {
  kind: Kind;
  circleIds: CircleId[];
  moment?: Moment;
  /** Quantas mostrar. Sem isso, mostra todas. */
  amount?: number;
}

export function OpportunityList({ kind, circleIds, moment, amount }: OpportunityListProps) {
  return (
    <ul className="mt-6 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
      {openOpportunities(kind, { circleIds, moment }).slice(0, amount).map((item) => (
        <li key={item.organization + item.title}>
          {suitsMoment(item, moment) && <p className="mb-1 font-semibold text-rosa">Para o seu momento</p>}
          <p className="mb-2"><KindTag kind={item.kind} /></p>
          <p className="font-display text-2xl leading-tight font-bold">{item.title}, {item.organization}</p>
          {item.deadline && <p className="mt-1 font-semibold">Até {formatDate(item.deadline)}</p>}
          <p className="mt-2">{item.description}{item.inEnglish && ' Site em inglês.'}</p>
          <div className="flex flex-wrap gap-x-6">
            <ExternalLink href={item.url}>{`Abrir ${item.organization}`}</ExternalLink>
            {item.sourceUrl && <ExternalLink href={item.sourceUrl}>Fonte</ExternalLink>}
          </div>
        </li>
      ))}
    </ul>
  );
}
