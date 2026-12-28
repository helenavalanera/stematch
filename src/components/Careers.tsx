import type { CircleId } from '../data/cards.ts';
import { careersOf } from '../data/careers.ts';
import { CareerDetails } from './CareerDetails.tsx';

/** Três cargos do círculo dela. Tocar em um abre o que faz, quanto ganha e como começar. */
export function Careers({ circleId }: { circleId: CircleId }) {
  return (
    <section id="cargos" className="bg-white px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Isso também é STEM</h2>
        <p className="mt-5 max-w-[36rem] text-xl">Três trabalhos que usam o que você já fez. Toque em um para ver o que ela faz e quanto ganha.</p>

        <div className="mt-10 border-b-2 border-marinho">
          {careersOf(circleId).map((career) => (
            <details key={career.id} name="cargo" className="group border-t-2 border-marinho">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3>
                  <span className="block text-[clamp(1.625rem,4vw,3.25rem)]">{career.hook}</span>
                  <span className="mt-2 block font-sans text-lg font-normal tracking-normal">{career.title}</span>
                </h3>
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-rosa font-display text-3xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="pt-3 pb-10">
                <CareerDetails career={career} heading="h4" />
                <a href={`./carreiras/${career.id}/`} className="link mt-4">Abrir a página de {career.title.toLowerCase()}</a>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap gap-x-7">
          <a href="./carreiras/" className="link">Ver os 12 cargos</a>
          <a href="./dicionario/" className="link">Travou em uma palavra? Abra o dicionário</a>
        </p>
      </div>
    </section>
  );
}
