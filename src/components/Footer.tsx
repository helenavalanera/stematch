import { TIMELINE } from '../data/circles.ts';
import { RESOURCES } from '../data/resources.ts';
import { Logo } from './Logo.tsx';
import type { Root } from './SiteNav.tsx';

export function Footer({ root }: { root: Root }) {
  return (
    <footer className="bg-marinho px-5 py-16 text-white sm:px-10">
      <div className="mx-auto max-w-7xl">
        <Logo />
        <nav aria-label="Rodapé" className="mt-3 flex flex-wrap gap-x-7">
          <a className="link" href={root}>Início</a>
          <a className="link" href={`${root}descobrir/`}>Quiz</a>
          {RESOURCES.map(({ path, title }) => <a key={path} className="link" href={root + path}>{title}</a>)}
          <a className="link" href={`${root}privacidade/`}>Privacidade</a>
          <a className="link" href="https://github.com/helenavalanera/stematch">Código no GitHub</a>
        </nav>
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
        <p className="mt-10 max-w-[44rem] text-base">As imagens foram recortadas e receberam tons de rosa e azul-marinho.</p>
      </div>
    </footer>
  );
}
