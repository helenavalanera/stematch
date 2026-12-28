import type { Answer } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { CARDS_PER_CIRCLE, countByCircle } from '../lib/match.ts';

/** O resultado do quiz nas quatro áreas: um traço cheio para cada "Já fiz". */
export function Affinity({ answers }: { answers: Answer[] }) {
  const totals = countByCircle(answers);
  const areas = [...TIMELINE].sort((a, b) => totals[b.id] - totals[a.id]);

  return (
    <dl className="mt-8 max-w-[34rem] space-y-3">
      {areas.map(({ id, area }) => (
        <div key={id} className="grid grid-cols-[1fr_1fr] items-center gap-5 sm:grid-cols-[13rem_1fr]">
          <dt>{area}</dt>
          <dd className="flex items-center gap-1.5">
            <span className="sr-only">{totals[id]} de {CARDS_PER_CIRCLE}</span>
            {Array.from({ length: CARDS_PER_CIRCLE }, (_, index) => (
              <span key={index} aria-hidden="true" className={`h-4 flex-1 rounded-full border-2 border-rosa ${index < totals[id] ? 'bg-rosa' : ''}`} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
