import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Avatar } from '../components/Avatar.tsx';
import { Logo, LogoIcon } from '../components/Logo.tsx';
import { CIRCLES } from '../data/circles.ts';
import { MOMENTS } from '../data/profileOptions.ts';
import { Feed } from './Feed.tsx';
import { GroupsSpace } from './GroupsSpace.tsx';
import { JobsSpace } from './JobsSpace.tsx';
import { MarketSpace } from './MarketSpace.tsx';
import { SPACES, type SpaceId } from './spaces.ts';
import type { Profile } from './supabase.ts';

const GROUPS = [...new Set(SPACES.map(({ group }) => group))];

const readSpace = (): SpaceId => SPACES.find(({ id }) => `#${id}` === location.hash)?.id ?? 'inicio';

interface SpaceProps {
  profile: Profile;
  /** O que aparece em "Pessoas". */
  people: ReactNode;
  /** O que aparece em "Meu perfil". */
  children: ReactNode;
}

/** A área pessoal: menu à esquerda (embaixo, no celular) e um espaço por vez no centro. */
export function Space({ profile, people, children }: SpaceProps) {
  const [current, setCurrent] = useState(readSpace);
  const heading = useRef<HTMLHeadingElement>(null);
  const space = SPACES.find(({ id }) => id === current)!;
  const firstName = profile.name.split(' ')[0];

  useEffect(() => {
    const change = () => {
      setCurrent(readSpace());
      window.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);

  return (
    <div className="min-h-svh pb-20 lg:pb-0">
      <header className="sticky top-0 z-20 border-b border-marinho/15 bg-white px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="../?site" aria-label="STEMatch, página inicial" className="inline-flex min-h-11 items-center">
            <LogoIcon className="h-10 sm:hidden" />
            <Logo className="hidden h-9 sm:block" />
          </a>
          <div className="flex items-center gap-x-5">
            <a href="../?site" className="link text-base">Voltar ao site</a>
            <a href="#perfil" aria-label="Meu perfil" className="rounded-full"><Avatar name={profile.name} className="size-11 text-base" /></a>
          </div>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[17rem_1fr]">
        <nav aria-label="Meu espaço" className="sticky top-16 hidden h-[calc(100svh-4rem)] self-start overflow-y-auto border-r border-marinho/15 bg-white px-3 py-5 lg:block">
          {GROUPS.map((group) => (
            <div key={group} className="mb-5">
              {group && <p className="px-3 pb-1 text-sm font-semibold text-marinho/75">{group}</p>}
              <ul>
                {SPACES.filter((item) => item.group === group).map(({ id, title, icon }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={id === current ? 'page' : undefined}
                      className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-base font-semibold hover:bg-rosa-claro aria-[current=page]:bg-rosa"
                    >
                      <Icon path={icon} />{title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <main className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-8 sm:py-9">
          <h1 ref={heading} tabIndex={-1} className="text-[clamp(2rem,4vw,2.75rem)]">{current === 'inicio' ? `Olá, ${firstName}` : space.title}</h1>
          {current === 'inicio' && (
            <p className="mt-1">{profile.circles.map((id) => CIRCLES[id].area).join(', ')}. {MOMENTS[profile.moment]}. <a href="#perfil" className="underline">Mudar</a></p>
          )}
          <div className="mt-6">
            {current === 'inicio' && <Feed profile={profile} />}
            {current === 'vagas' && <JobsSpace profile={profile} />}
            {current === 'mercado' && <MarketSpace profile={profile} />}
            {current === 'grupos' && <GroupsSpace profile={profile} />}
            {current === 'pessoas' && people}
            {current === 'perfil' && <div className="panel sm:p-9">{children}</div>}
          </div>
        </main>
      </div>

      {/* No celular, os mesmos espaços ficam ao alcance do polegar. O perfil está na foto, no topo. */}
      <nav aria-label="Meu espaço" className="fixed inset-x-0 bottom-0 z-20 border-t border-marinho/15 bg-white lg:hidden">
        <ul className="grid grid-cols-5">
          {SPACES.filter(({ id }) => id !== 'perfil').map(({ id, short, icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === current ? 'page' : undefined}
                className="group flex min-h-16 flex-col items-center justify-center gap-0.5 text-[0.8125rem] font-semibold"
              >
                <span className="rounded-full px-3.5 py-0.5 group-aria-[current=page]:bg-rosa"><Icon path={icon} /></span>{short}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}
