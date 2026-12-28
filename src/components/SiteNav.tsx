import { isAccountEnabled } from '../lib/config.ts';
import { Logo } from './Logo.tsx';
import { SideMenu } from './SideMenu.tsx';

/** Caminho de uma página até o início do site. */
export type Root = './' | '../' | '../../';

/** Menu do topo. O botão "Menu" abre a barra lateral com todas as páginas. */
export function SiteNav({ root }: { root: Root }) {
  return (
    <nav aria-label="Principal" className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-base">
      <a href={root} aria-label="STEMatch, início" className="inline-flex min-h-11 items-center"><Logo /></a>
      <div className="flex items-center gap-x-5 lg:gap-x-7">
        <a href={`${root}descobrir/`} className="link hidden sm:inline-flex">Quiz</a>
        <a href={`${root}vagas/`} className="link hidden md:inline-flex">Vagas</a>
        <a href={`${root}mapa/`} className="link hidden md:inline-flex">Mapa</a>
        <a href={`${root}perspectivas/`} className="link hidden md:inline-flex">Perspectivas</a>
        {isAccountEnabled && <a href={`${root}perfil/`} className="link">Meu perfil</a>}
        <SideMenu root={root} />
      </div>
    </nav>
  );
}
