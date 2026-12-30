import { useRef } from 'react';
import { MATCH_TITLE, RESOURCES } from '../data/resources.ts';
import type { Root } from './SiteNav.tsx';

const MATCH = { path: '', title: MATCH_TITLE, purpose: '12 cards sobre o que você já fez. Leva poucos minutos e não pede cadastro.' };

/** Barra lateral. O <dialog> do navegador já cuida do foco e da tecla Esc. */
export function SideMenu({ root }: { root: Root }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" aria-haspopup="dialog" className="min-h-11 rounded-full border-2 border-marinho px-4 py-1 font-display sm:px-5 text-base font-semibold" onClick={() => dialog.current?.showModal()}>Menu</button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="side-menu"
        // O clique fora da barra chega no próprio <dialog>.
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className="min-h-full px-6 pt-3 pb-10">
          <div className="flex justify-end">
            <button type="button" className="link" onClick={close}>Fechar</button>
          </div>
          <ul className="mt-2 border-b-2 border-marinho">
            {[MATCH, ...RESOURCES].map(({ path, title, purpose }) => (
              <li key={path} className="border-t-2 border-marinho">
                <a href={root + path} onClick={close} className="group block py-4">
                  <span className="font-display text-2xl leading-tight font-bold group-hover:underline">{title}</span>
                  <span className="mt-1 block text-base">{purpose}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
