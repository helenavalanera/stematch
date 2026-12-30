import { useState } from 'react';
import { EVENTS } from '../data/initiatives.ts';
import { OPPORTUNITIES } from '../data/opportunities.ts';
import { formatDate, todayInBrasilia } from '../lib/dates.ts';
import { ExternalLink } from './ExternalLink.tsx';

interface Item {
  name: string;
  detail: string;
  url: string;
  /** Dia confirmado (AAAA-MM-DD). Sem ele, só se sabe o mês da última edição. */
  date?: string;
  month: number;
}

const WEEKDAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
/** Quantos meses dá para avançar. */
const LAST_STEP = 12;

const monthOf = (date: string) => Number(date.slice(5, 7));

const today = todayInBrasilia();

const ITEMS: Item[] = [
  ...EVENTS.map((event) => ({ name: event.name, detail: `${event.description} ${event.when}`, url: event.url, date: event.date, month: event.month })),
  ...OPPORTUNITIES.filter(({ deadline }) => deadline && deadline >= today).map(({ title, organization, deadline, url }) => ({
    name: `${title}, ${organization}`,
    detail: 'Último dia de inscrição.',
    url,
    date: deadline,
    month: monthOf(deadline!),
  })),
];

/** O mês que fica `step` meses depois do atual, no formato AAAA-MM. */
const monthAfter = (step: number) => new Date(Date.UTC(Number(today.slice(0, 4)), monthOf(today) - 1 + step, 1)).toISOString().slice(0, 7);

const hasDate = (month: string) => ITEMS.some(({ date }) => date && date >= today && date.startsWith(month));

/** Abre no primeiro mês que tem algum dia marcado. */
const FIRST_STEP = Math.max(0, Array.from({ length: LAST_STEP + 1 }, (_, step) => monthAfter(step)).findIndex(hasDate));

export function EventCalendar() {
  const [step, setStep] = useState(FIRST_STEP);
  const [day, setDay] = useState<string>();

  const month = monthAfter(step);
  const [year, monthNumber] = month.split('-').map(Number);
  const title = new Date(`${month}-01T12:00:00Z`).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  const blanks = new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const cells = [...Array<undefined>(blanks).fill(undefined), ...Array.from({ length }, (_, index) => `${month}-${String(index + 1).padStart(2, '0')}`)];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, index) => Array.from({ length: 7 }, (_, column) => cells[index * 7 + column]));

  const dated = ITEMS.filter((item) => item.date?.startsWith(month)).sort((a, b) => a.date!.localeCompare(b.date!));
  const expected = ITEMS.filter((item) => !item.date && item.month === monthNumber);
  const found = day ? dated.filter((item) => item.date === day) : [...dated, ...expected];

  const goTo = (next: number) => {
    setStep(next);
    setDay(undefined);
  };

  return (
    <div className="mt-10 grid items-start gap-x-16 gap-y-10 lg:grid-cols-[26rem_1fr]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <button type="button" aria-label="Mês anterior" disabled={step === 0} onClick={() => goTo(step - 1)} className="button min-h-11 px-4 py-1 disabled:opacity-40">←</button>
          <h3 aria-live="polite" className="text-2xl first-letter:uppercase">{title}</h3>
          <button type="button" aria-label="Próximo mês" disabled={step === LAST_STEP} onClick={() => goTo(step + 1)} className="button min-h-11 px-4 py-1 disabled:opacity-40">→</button>
        </div>
        <table className="mt-5 w-full table-fixed text-center">
          <caption className="sr-only">{`Calendário de ${title}`}</caption>
          <thead>
            <tr>{WEEKDAYS.map((name) => <th key={name} scope="col" className="py-2 text-base"><abbr title={name} className="no-underline">{name.slice(0, 3)}</abbr></th>)}</tr>
          </thead>
          <tbody>
            {weeks.map((week, index) => (
              <tr key={index}>
                {week.map((date, column) => (
                  <td key={column} className="p-0.5">
                    {date && (dated.some((item) => item.date === date) ? (
                      <button
                        type="button"
                        aria-label={`${formatDate(date)}, com evento`}
                        aria-pressed={day === date}
                        onClick={() => setDay(day === date ? undefined : date)}
                        className={`mx-auto grid aspect-square w-full max-w-11 place-items-center rounded-full border-2 border-marinho font-bold ${day === date ? 'bg-marinho text-white' : 'bg-rosa'}`}
                      >
                        {Number(date.slice(8))}
                      </button>
                    ) : (
                      <span className="mx-auto grid aspect-square w-full max-w-11 place-items-center">{Number(date.slice(8))}</span>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-base">Em rosa, os dias com data confirmada. Toque para ver só aquele dia.</p>
      </div>

      <div>
        {found.length === 0 && <p className="text-xl">Ainda não temos nada para este mês.</p>}
        <ul className="border-marinho [&:not(:empty)]:border-b-2">
          {found.map((item) => (
            <li key={item.name} className="border-t-2 border-marinho py-5">
              <p className="font-semibold">{item.date ? formatDate(item.date) : 'Data de 2027 a confirmar'}</p>
              <h4 className="mt-1 font-display text-2xl leading-tight font-bold">{item.name}</h4>
              <p className="mt-1">{item.detail}</p>
              <ExternalLink href={item.url} className="button button-small mt-3">{`Abrir ${item.name}`}</ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
