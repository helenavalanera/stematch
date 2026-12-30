import { useEffect, useState } from 'react';
import { MATCH_TITLE, RESOURCES } from '../data/resources.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { hasStoredSession } from '../lib/session.ts';
import { Logo, LogoIcon } from './Logo.tsx';
import { SideMenu } from './SideMenu.tsx';

/** Caminho de uma página até o início do site. */
export type Root = './' | '../' | '../../';

// Na ordem da jornada: descobrir, entender a área e, então, agir.
const PAGES = [{ path: '', short: MATCH_TITLE }, ...RESOURCES];

/** Altura do menu. Com o mouse nesta faixa, ele também aparece. */
const NAV_HEIGHT = 64;

/** A página inicial é a única que usa './'. */
const isCurrent = (path: string, root: Root) => (path ? location.pathname.endsWith(`/${path}`) : root === './');

/** Some quando ela desce a página e volta quando ela sobe ou leva o cursor ao topo. */
function useIsHidden() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const moved = window.scrollY - last;
      // Ignora tremores pequenos do dedo ou do trackpad.
      if (Math.abs(moved) < 6 && window.scrollY > NAV_HEIGHT) return;
      setIsHidden(moved > 0 && window.scrollY > NAV_HEIGHT);
      last = window.scrollY;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.clientY < NAV_HEIGHT) setIsHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return isHidden;
}

/** Menu fixo no topo: logo, páginas e entrada em uma linha. Em telas menores, as páginas ficam no botão "Menu". */
export function SiteNav({ root }: { root: Root }) {
  const isHidden = useIsHidden();

  return (
    <>
      {/* Guarda o lugar do menu, que é fixo. */}
      <div className="h-16" />
      <nav
        aria-label="Principal"
        className={`fixed inset-x-0 top-0 z-30 border-b border-marinho/15 bg-white px-5 text-base transition-transform duration-200 focus-within:translate-y-0 motion-reduce:transition-none sm:px-10 ${isHidden ? '-translate-y-full' : ''}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          <a href={root} aria-label="STEMatch, início" className="inline-flex min-h-11 shrink-0 items-center">
            <LogoIcon className="h-10 sm:hidden" />
            <Logo className="hidden h-10 sm:block" />
          </a>
          <ul className="hidden items-center gap-x-5 whitespace-nowrap min-[73rem]:flex xl:gap-x-7">
            {PAGES.map(({ path, short }) => (
              <li key={path}>
                <a
                  href={root + path}
                  aria-current={isCurrent(path, root) ? 'page' : undefined}
                  className="inline-flex min-h-11 items-center font-semibold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-4"
                >
                  {short}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-x-2">
            <a href={`${root}perfil/`} className="button min-h-11 px-4 py-1 text-base whitespace-nowrap sm:px-5">{isAccountEnabled && !hasStoredSession() ? 'Entrar' : 'Meu espaço'}</a>
            <div className="min-[73rem]:hidden"><SideMenu root={root} /></div>
          </div>
        </div>
      </nav>
    </>
  );
}
