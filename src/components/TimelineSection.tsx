import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { CIRCLES, CircleId } from '../data/stematchData';

interface TimelineSectionProps {
  onJumpToInvitation: () => void;
}

const TIMELINE_ORDER: CircleId[] = ['ada', 'bertha', 'enedina', 'katherine'];

export function TimelineSection({ onJumpToInvitation }: TimelineSectionProps) {
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});

  return (
    <section id="topo" className="bg-[var(--theme-canvas)]">
      {/* Opening wash uniting rosa, lilás, amarelo e azul softly */}
      <div className="hero-wash">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 sm:pt-16 sm:pb-14">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-4">
              STEMatch
              <span className="mx-2 text-[var(--theme-sep)]" aria-hidden="true">·</span>
              E se você já fizer parte?
            </p>

            <h1 className="font-serif text-[clamp(2.4rem,4.8vw,4.1rem)] leading-[1.06] font-medium tracking-tight text-[var(--theme-ink)] mb-5">
              Elas também tinham outras vidas
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--theme-muted)] max-w-2xl mb-7">
              Antes de virarem referência em tecnologia, ciência, engenharia e matemática, essas
              quatro mulheres estudavam música, jogavam cartas, davam aulas e imaginavam futuros
              improváveis. Role pela linha do tempo e veja onde a história delas cruza com a sua.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a
                href="#timeline"
                className="inline-flex items-center gap-2 px-5 py-3 font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap"
              >
                Percorrer a timeline
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onJumpToInvitation}
                className="font-medium text-[var(--theme-ink)] hover:text-[var(--theme-accent)] underline underline-offset-4 decoration-[var(--theme-line-strong)] hover:decoration-[var(--theme-accent)] transition-colors whitespace-nowrap"
              >
                Ir direto para “E você?”
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal quiet year strip on desktop */}
      <div className="border-y border-[var(--theme-line)] bg-[var(--theme-surface)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-[13px]">
          {TIMELINE_ORDER.map((id) => {
            const person = CIRCLES[id];
            return (
              <a
                key={id}
                href={`#historia-${id}`}
                className="group flex flex-col gap-0.5 transition-colors"
              >
                <span className={`font-semibold tabular-nums ${person.textClass}`}>
                  {person.years}
                </span>
                <span className="font-medium text-[var(--theme-ink)] group-hover:underline underline-offset-4">
                  {person.name}
                </span>
                <span className="text-[var(--theme-muted)]">{person.area}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Editorial timeline entries */}
      <div id="timeline" className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-20">
        <div className="space-y-16 sm:space-y-24">
          {TIMELINE_ORDER.map((id, idx) => {
            const person = CIRCLES[id];
            const isReversed = idx % 2 === 1;
            const isFailed = failedPortraits[id];

            return (
              <article
                key={id}
                id={`historia-${id}`}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-16 sm:pb-24 border-b border-[var(--theme-line)] last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div
                    className={`aspect-[3/4] max-w-[420px] mx-auto lg:mx-0 rounded-xl overflow-hidden border ${person.bgTintClass} ${person.borderTintClass}`}
                  >
                    {!isFailed ? (
                      <img
                        src={person.portrait}
                        alt={person.portraitAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedPortraits((prev) => ({ ...prev, [id]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                        <p className={`text-xs font-medium mb-2 tabular-nums ${person.textClass}`}>
                          {person.years}
                        </p>
                        <p className="font-serif text-3xl text-[var(--theme-ink)]">{person.name}</p>
                        <p className="text-sm text-[var(--theme-muted)] mt-2">{person.area}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 flex flex-col ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-2">
                    <span className={`font-semibold tabular-nums ${person.textClass}`}>
                      {person.years}
                    </span>
                    <span className="mx-2 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                    <span>Círculo de {person.area}</span>
                    <span className="mx-2 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                    <span>{person.place}</span>
                  </p>

                  <h2 className="font-serif text-3xl sm:text-[40px] font-medium tracking-tight text-[var(--theme-ink)] leading-[1.12] mb-8">
                    {person.name}
                  </h2>

                  <dl className="divide-y divide-[var(--theme-line)] border-t border-b border-[var(--theme-line)]">
                    <div className="py-5">
                      <dt className="text-xs sm:text-[13px] font-semibold text-[var(--theme-ink)] mb-2">
                        O que ela gostava de fazer
                      </dt>
                      <dd className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)]">
                        {person.likedToDo}
                      </dd>
                    </div>

                    <div className="py-5">
                      <dt className="text-xs sm:text-[13px] font-semibold text-[var(--theme-ink)] mb-2">
                        O que fez na profissão
                      </dt>
                      <dd className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)]">
                        {person.professionalWork}
                      </dd>
                    </div>

                    <div className={`py-5 -mx-4 px-4 rounded-lg ${person.bgTintClass}`}>
                      <dt className={`text-xs sm:text-[13px] font-semibold mb-2 ${person.textClass}`}>
                        Onde isso aparece na sua vida
                      </dt>
                      <dd className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-ink)]">
                        {person.inYourLife}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs text-[var(--theme-muted)]">
                    Fontes consultadas: {person.sourcesLabel}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
