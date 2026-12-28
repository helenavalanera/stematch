import { TIMELINE } from '../data/circles.ts';

/** As quatro histórias, em ordem de nascimento. */
export function Stories() {
  return (
    <section id="historias" className="bg-rosa px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[16ch] text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Antes dos grandes feitos, havia uma rotina</h2>
        <ol className="mt-14 grid gap-x-16 gap-y-16 lg:grid-cols-2">
          {TIMELINE.map((circle) => (
            <li key={circle.id} className="grid items-start gap-x-8 gap-y-5 sm:grid-cols-[11rem_1fr]">
              <img
                src={circle.portrait}
                alt={circle.portraitAlt}
                loading="lazy"
                className="size-44 rounded-full border-[6px] border-marinho"
              />
              <div>
                <p className="font-display text-lg font-semibold">{circle.years}, {circle.place}</p>
                <h3 className="mt-2 text-[1.75rem] leading-[1.1] sm:text-[2rem]">{circle.name} {circle.everyday}</h3>
                <p className="mt-4">{circle.work}</p>
                <p className="mt-3 text-sm">
                  {circle.photoCredit}. Fontes:{' '}
                  {circle.sources.map((source, index) => (
                    <span key={source.url}>{index > 0 && ', '}<a href={source.url} target="_blank" rel="noopener noreferrer" className="underline">{source.label}</a></span>
                  ))}.
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm">As imagens foram recortadas e receberam tons de rosa e azul-marinho.</p>
      </div>
    </section>
  );
}
