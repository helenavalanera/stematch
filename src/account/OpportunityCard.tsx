import type { ReactNode } from 'react';
import { KindTag } from '../components/KindTag.tsx';
import type { Opportunity } from '../data/opportunities.ts';
import { formatDate } from '../lib/dates.ts';

interface OpportunityCardProps {
  item: Opportunity;
  /** Por que ela está vendo isto. */
  reasons?: string[];
  /** Botões extras, ao lado do principal. */
  children?: ReactNode;
}

/** Uma oportunidade. O cartão não clica: a ação é sempre o botão cheio. */
export function OpportunityCard({ item, reasons = [], children }: OpportunityCardProps) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <KindTag tag={item.tag ?? item.kind} />
        <span className="text-base font-semibold">{item.deadline ? `Até ${formatDate(item.deadline)}` : 'Sem prazo'}</span>
      </div>
      <h3 className="mt-3 text-2xl leading-tight">{item.title}</h3>
      <p className="font-semibold">{item.organization}</p>
      <p className="mt-2">{item.description}{item.inEnglish && ' Site em inglês.'}</p>
      {reasons.length > 0 && <p className="mt-2 text-base">Por que aparece: {reasons.join(', ')}.</p>}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="button button-small">
          Abrir site oficial<span className="sr-only"> de {item.organization} (abre em nova aba)</span>
        </a>
        {children}
      </div>
    </>
  );
}
