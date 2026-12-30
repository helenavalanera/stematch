import type { CircleId } from '../data/cards.ts';
import { openOpportunities, type Kind } from '../data/opportunities.ts';
import { formatDate } from '../lib/dates.ts';
import { ExternalLink } from './ExternalLink.tsx';
import { KindTag } from './KindTag.tsx';

interface OpportunityListProps {
  kind: Kind;
  circleIds: CircleId[];
  /** Quantas mostrar. Sem isso, mostra todas. */
  amount?: number;
}

/** Oportunidades de um tipo. O cartão não clica: a ação é o botão. */
export function OpportunityList({ kind, circleIds, amount }: OpportunityListProps) {
  return (
    <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {openOpportunities(kind, { circleIds }).slice(0, amount).map((item) => (
        <li key={item.organization + item.title} className="panel flex flex-col items-start">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <KindTag tag={item.tag ?? item.kind} />
            <span className="text-base font-semibold">{item.deadline ? `Até ${formatDate(item.deadline)}` : 'Sem prazo'}</span>
          </div>
          <h3 className="mt-3 text-2xl leading-tight">{item.title}</h3>
          <p className="mt-1 font-semibold">{item.organization}</p>
          <p className="mt-2 mb-5">{item.description}{item.inEnglish && ' Site em inglês.'}</p>
          <div className="mt-auto flex flex-wrap gap-2.5">
            <ExternalLink href={item.url} className="button button-small">{`Abrir ${item.organization}`}</ExternalLink>
            {item.sourceUrl && <ExternalLink href={item.sourceUrl} className="button button-small button-outline">Fonte</ExternalLink>}
          </div>
        </li>
      ))}
    </ul>
  );
}
