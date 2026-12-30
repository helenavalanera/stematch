import { AnimatePresence, motion } from 'motion/react';
import type { CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { COMMUNITIES } from '../data/communities.ts';
import { ExternalLink } from './ExternalLink.tsx';

interface CommunitiesProps {
  selected: CircleId;
  onSelect: (id: CircleId) => void;
}

export function Communities({ selected, onSelect }: CommunitiesProps) {
  return (
    <section id="comunidades" className="bg-rosa-claro px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[14ch] text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Conheça novas comunidades</h2>
        <p className="mt-5 max-w-[36rem] text-xl">Escolha a área e veja por onde começar em cada grupo. Dá para participar de mais de um.</p>

        <a href="./mapa/" className="button mt-7">Ver o mapa por estado</a>

        <div role="group" aria-label="Escolher área" className="mt-9 flex flex-wrap gap-3">
          {TIMELINE.map((circle) => {
            const isSelected = circle.id === selected;
            return (
              <button
                key={circle.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(circle.id)}
                className={`flex min-h-12 items-center gap-3 rounded-full border-2 border-marinho py-1 pr-5 pl-1.5 font-display text-lg font-semibold transition-colors ${
                  isSelected ? 'bg-marinho text-white' : 'bg-white'
                }`}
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
              {COMMUNITIES[selected].map((community) => (
                <li key={community.name} className="grid gap-x-12 gap-y-3 lg:grid-cols-[1.1fr_1fr]">
                  <h3 className="text-[clamp(2rem,4vw,3.5rem)]">{community.name}</h3>
                  <div className="max-w-[34rem]">
                    <p>{community.description} <strong>{community.inEnglish ? 'Site em inglês.' : 'Em português.'}</strong></p>
                    <p className="mt-2 font-semibold">Para começar: {community.firstStep}</p>
                    <ExternalLink href={community.url}>{`Visitar ${community.name}`}</ExternalLink>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-3xl bg-marinho p-7 text-white sm:p-10">
          <p className="max-w-[34rem] font-display text-[1.75rem] leading-tight font-bold">Descubra quais vagas e grupos combinam com o seu resultado</p>
          <a href="./perfil/" className="button button-light">Montar meu espaço</a>
        </div>
      </div>
    </section>
  );
}
