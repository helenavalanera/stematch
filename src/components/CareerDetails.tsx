import type { Career } from '../data/careers.ts';
import { formatMoney } from '../lib/money.ts';
import { ExternalLink } from './ExternalLink.tsx';

interface CareerDetailsProps {
  career: Career;
  heading: 'h2' | 'h4';
}

/** O que ela faz, quanto ganha e como começar. Usado na página inicial e na página de cada cargo. */
export function CareerDetails({ career, heading: Heading }: CareerDetailsProps) {
  const { salary, example } = career;

  return (
    <div className="grid gap-x-16 gap-y-9 lg:grid-cols-2">
      <div>
        <Heading className="font-display text-2xl font-bold">O que ela faz</Heading>
        <p className="mt-2">{career.whatSheDoes}</p>
        <p className="mt-3"><strong>Onde aparece:</strong> {career.places.join(', ').toLowerCase()}.</p>
        {example && (
          <>
            <p className="mt-3"><strong>{example.name}</strong> {example.text}</p>
            <ExternalLink href={example.url}>Ler a reportagem</ExternalLink>
          </>
        )}
        <Heading className="mt-7 font-display text-2xl font-bold">Como começar</Heading>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          {career.howToStart.map((step) => <li key={step}>{step}</li>)}
        </ul>
      </div>

      <div>
        <Heading className="font-display text-2xl font-bold">Quanto ganha por mês</Heading>
        <SalaryRange low={salary.low} middle={salary.middle} high={salary.high} middleLabel={salary.middleLabel} />
        <p className="mt-5 text-base">
          Ocupação na fonte: {salary.occupation}. {salary.basis} Varia por cidade, porte da empresa e experiência, e quem está começando pode ganhar menos.
        </p>
        <ExternalLink href={salary.url}>Ver a fonte do salário</ExternalLink>
      </div>
    </div>
  );
}

interface SalaryRangeProps {
  low: number;
  middle: number;
  high: number;
  middleLabel: string;
}

function SalaryRange({ low, middle, high, middleLabel }: SalaryRangeProps) {
  const position = ((middle - low) / (high - low)) * 100;

  return (
    <div className="mt-3">
      <p className="font-display text-4xl leading-tight font-bold sm:text-5xl">{formatMoney(middle)}</p>
      <p>de {middleLabel}</p>
      <div aria-hidden="true" className="relative mt-5 h-3 rounded-full bg-rosa">
        <span className="absolute top-1/2 size-7 -translate-1/2 rounded-full border-4 border-white bg-marinho" style={{ left: `${position}%` }} />
      </div>
      <p className="mt-3 flex justify-between gap-4 font-semibold">
        <span>de {formatMoney(low)}</span>
        <span>a {formatMoney(high)}</span>
      </p>
    </div>
  );
}
