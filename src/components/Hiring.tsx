import { CAREERS } from '../data/careers.ts';

const RANKED = CAREERS.filter(({ salary }) => salary.hiring).sort((a, b) => b.salary.hiring! - a.salary.hiring!);

/** Quantas pessoas entram para cada cem que saem, por cargo. */
export function Hiring() {
  return (
    <ol className="mt-10 grid gap-x-16 md:grid-cols-2">
      {RANKED.map(({ id, title, salary }) => {
        const hired = Math.round(salary.hiring! * 100);
        return (
          <li key={id} className="border-t-2 border-marinho py-4">
            <div className="flex items-baseline justify-between gap-4">
              <a href={`../carreiras/${id}/`} className="link">{title}</a>
              <strong className="font-display text-2xl">{hired}</strong>
            </div>
            {/* O traço no meio da barra marca 100: à direita dele, entra mais gente do que sai. */}
            <div aria-hidden="true" className="relative h-3 rounded-full bg-rosa">
              <span className="block h-full rounded-full bg-marinho" style={{ width: `${hired / 2}%` }} />
              <span className="absolute -inset-y-1 left-1/2 w-0.5 bg-[#b0406f]" />
            </div>
            <p className="mt-1 text-base">{hired > 100 ? 'Entra mais gente do que sai' : 'Sai mais gente do que entra'}</p>
          </li>
        );
      })}
    </ol>
  );
}
