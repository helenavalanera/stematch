import { isAccountEnabled } from '../lib/config.ts';
import { hasStoredSession } from '../lib/session.ts';
import { Logo, LogoIcon } from './Logo.tsx';
import { SideMenu } from './SideMenu.tsx';

/** Caminho de uma página até o início do site. */
export type Root = './' | '../' | '../../';

// Na ordem da jornada: descobrir, entender a área e, então, agir.
const PAGES = [
  { path: 'descobrir/', title: 'Quiz' },
  { path: 'mulheres/', title: 'Mulheres da área' },
  { path: 'carreiras/', title: 'Carreiras' },
  { path: 'dicionario/', title: 'Dicionário' },
  { path: 'perspectivas/', title: 'Perspectivas' },
  { path: 'vagas/', title: 'Vagas e bolsas' },
  { path: 'mapa/', title: 'Grupos e eventos' },
];

/** Menu do topo. Em telas largas as páginas ficam na mesma linha; nas menores, numa faixa que desliza. */
export function SiteNav({ root }: { root: Root }) {
  // Na abertura o nome já aparece grande, e no celular a logo completa não cabe: nos dois casos, só o ícone.
  const isHome = root === './';

  const links = PAGES.map(({ path, title }) => (
    <li key={path} className="shrink-0">
      <a href={root + path} aria-current={location.pathname.endsWith(`/${path}`) ? 'page' : undefined} className="link aria-[current=page]:decoration-4">
        {title}
      </a>
    </li>
  ));

  return (
    <nav aria-label="Principal" className="mx-auto max-w-7xl text-base">
      <div className="flex items-center justify-between gap-4">
        <a href={root} aria-label="STEMatch, início" className="inline-flex min-h-11 shrink-0 items-center">
          <LogoIcon className={isHome ? 'h-12' : 'h-12 sm:hidden'} />
          {!isHome && <Logo className="hidden h-11 sm:block" />}
        </a>
        <ul className="hidden items-center gap-x-5 whitespace-nowrap xl:flex">{links}</ul>
        <div className="flex items-center gap-x-5">
          {isAccountEnabled && <a href={`${root}perfil/`} className="link whitespace-nowrap">{hasStoredSession() ? 'Meu perfil' : 'Entrar'}</a>}
          <div className="xl:hidden"><SideMenu root={root} /></div>
        </div>
      </div>
      <ul className="-mx-5 mt-1 flex gap-x-6 overflow-x-auto px-5 whitespace-nowrap sm:-mx-10 sm:px-10 xl:hidden">{links}</ul>
    </nav>
  );
}
