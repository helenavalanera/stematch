import type { ReactNode } from 'react';
import { TIMELINE } from '../data/circles.ts';

export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="bg-marinho px-5 py-16 text-white sm:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-3xl font-bold">STEMatch</p>
        <div className="mt-3 flex flex-wrap gap-x-7">
          {children}
          <a className="link" href="https://github.com/helenavalanera/stematch">Código no GitHub</a>
        </div>
        <h2 className="mt-10 text-xl">Imagens e fontes das histórias</h2>
        <ul className="mt-3 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((circle) => (
            <li key={circle.id}>
              <p className="font-semibold">{circle.name}</p>
              <p className="text-base">{circle.photoCredit}</p>
              {circle.sources.map((source) => (
                <a key={source.url} href={source.url} className="link flex text-base font-normal">{source.label}</a>
              ))}
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[44rem] text-base">
          As imagens foram recortadas e receberam tons de rosa e azul-marinho. Suas respostas ficam só neste navegador.
        </p>
      </div>
    </footer>
  );
}
