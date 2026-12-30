import { MATCH_TITLE, RESOURCES } from '../data/resources.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { hasStoredSession } from '../lib/session.ts';
import { Logo, LogoIcon } from './Logo.tsx';
import { SideMenu } from './SideMenu.tsx';

/** Caminho de uma página até o início do site. */
export type Root = './' | '../' | '../../';

// Na ordem da jornada: descobrir, entender a área e, então, agir.
const PAGES = [{ path: '', title: MATCH_TITLE }, ...RESOURCES];

/** A página inicial é a única que usa './'. */
const isCurrent = (path: string, root: Root) => (path ? location.pathname.endsWith(`/${path}`) : root === './');

/** Menu do topo. Em telas largas as páginas ficam na mesma linha; nas menores, numa faixa que desliza. */
export function SiteNav({ root }: { root: Root }) {
  const links = PAGES.map(({ path, title }) => (
    <li key={path} className="shrink-0">
      <a href={root + path} aria-current={isCurrent(path, root) ? 'page' : undefined} className="link aria-[current=page]:decoration-4">
        {title}
      </a>
    </li>
  ));

  return (
    <nav aria-label="Principal" className="mx-auto max-w-7xl text-base">
      <div className="flex items-center justify-between gap-4">
        <a href={root} aria-label="STEMatch, início" className="inline-flex min-h-11 shrink-0 items-center">
          <LogoIcon className="h-12 sm:hidden" />
          <Logo className="hidden h-11 sm:block" />
        </a>
        <ul className="hidden items-center gap-x-3 text-[0.9375rem] whitespace-nowrap min-[88rem]:flex">{links}</ul>
        <div className="flex items-center gap-x-2">
          <a href={`${root}perfil/`} className="button min-h-11 px-5 py-1 text-base whitespace-nowrap">{isAccountEnabled && !hasStoredSession() ? 'Entrar' : 'Meu espaço'}</a>
          <div className="min-[88rem]:hidden"><SideMenu root={root} /></div>
        </div>
      </div>
      <ul className="-mx-5 mt-1 flex gap-x-6 overflow-x-auto px-5 whitespace-nowrap sm:-mx-10 sm:px-10 min-[88rem]:hidden">{links}</ul>
    </nav>
  );
}
