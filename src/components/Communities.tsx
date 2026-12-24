import { AnimatePresence, motion } from 'motion/react';
import type { CircleId } from '../data/cards.ts';
import { TIMELINE, CIRCLES } from '../data/circles.ts';
import { PLACES } from '../data/places.ts';

interface CommunitiesProps {
  selected: CircleId;
  onSelect: (id: CircleId) => void;
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

export function Communities({ selected, onSelect }: CommunitiesProps) {
  const { communities, opportunities } = PLACES[selected];
  const { color } = CIRCLES[selected];

  return (
    <section id="comunidades" className="bg-white px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[14ch] text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Tem gente esperando por você</h2>
        <p className="mt-5 max-w-[36rem] text-xl">Comunidades reais, separadas por área. Escolha uma e dê um passo pequeno.</p>

        <div role="group" aria-label="Escolher área" className="mt-9 flex flex-wrap gap-3">
          {TIMELINE.map((circle) => {
            const isSelected = circle.id === selected;
            return (
              <button
                key={circle.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(circle.id)}
                className="flex min-h-12 items-center gap-3 rounded-full border-2 py-1 pr-5 pl-1.5 font-display text-lg font-semibold transition-colors"
                style={{
                  borderColor: circle.color,
                  background: isSelected ? circle.color : 'white',
                  color: isSelected ? 'white' : circle.color,
                }}
              >
                <img src={circle.portrait} alt="" width="40" height="40" loading="lazy" className="size-9 rounded-full" />
                {circle.area}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.18 }}
          >
            <ul className="mt-14 space-y-12">
              {communities.map((community) => (
                <li key={community.name} className="grid gap-x-12 gap-y-3 lg:grid-cols-[1.1fr_1fr]">
                  <h3 className="text-[clamp(2rem,4vw,3.5rem)]" style={{ color }}>{community.name}</h3>
                  <div className="max-w-[34rem]">
                    <p>{community.description}</p>
                    <p className="mt-2 font-semibold">Para começar: {community.firstStep}</p>
                    <ExternalLink href={community.url}>{`Visitar ${community.name}`}</ExternalLink>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-20 rounded-[2rem] p-6 text-white sm:p-12" style={{ background: color }}>
              <h3 className="text-3xl sm:text-4xl">Quando quiser se aprofundar</h3>
              <p className="mt-3 max-w-[36rem]">Cursos, bolsas e eventos. Datas e regras mudam: confirme no site oficial.</p>
              <ul className="mt-9 grid gap-x-12 gap-y-9 sm:grid-cols-2">
                {opportunities.map((item) => (
                  <li key={item.name + item.organization}>
                    <p className="font-display text-xl font-semibold">{item.name}</p>
                    <p>{item.description}</p>
                    <ExternalLink href={item.url}>{item.organization}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
