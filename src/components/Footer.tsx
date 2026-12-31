import { MATCH_TITLE, RESOURCES } from '../data/resources.ts';
import { Logo } from './Logo.tsx';
import type { Root } from './SiteNav.tsx';

export function Footer({ root }: { root: Root }) {
  const columns = [
    {
      title: 'Sobre',
      links: [
        { title: 'Por que o STEMatch existe', url: `${root}sobre/` },
        { title: 'Pitch do projeto', url: `${root}pitch/` },
        { title: 'As quatro histórias', url: `${root}sobre/#historias` },
        { title: 'Privacidade', url: `${root}privacidade/` },
        { title: 'Código no GitHub', url: 'https://github.com/helenavalanera/stematch' },
      ],
    },
    {
      title: 'Conheça a plataforma',
      links: [
        { title: MATCH_TITLE, url: root },
        ...RESOURCES.map(({ path, title }) => ({ title, url: root + path })),
      ],
    },
  ];

  return (
    <footer className="bg-marinho px-5 py-16 text-white sm:px-10">
      <div className="mx-auto max-w-7xl">
        <Logo className="h-14 max-w-full text-rosa" />
        <nav aria-label="Rodapé" className="mt-8 grid max-w-3xl grid-cols-2 gap-x-6 sm:gap-x-16">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xl sm:text-2xl">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map(({ title, url }) => (
                  <li key={url}><a className="link py-1.5 text-base leading-snug font-normal" href={url}>{title}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
