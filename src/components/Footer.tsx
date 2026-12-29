import { RESOURCES } from '../data/resources.ts';
import { Logo } from './Logo.tsx';
import type { Root } from './SiteNav.tsx';

export function Footer({ root }: { root: Root }) {
  const columns = [
    {
      title: 'Pitch e hackathon',
      links: [
        { title: 'Pitch do projeto', url: root },
        { title: 'As quatro histórias', url: `${root}#historias` },
        { title: 'Como foi feito', url: `${root}#como-foi-feito` },
        { title: 'Código no GitHub', url: 'https://github.com/helenavalanera/stematch' },
      ],
    },
    {
      title: 'Conheça a plataforma',
      links: [
        { title: 'Quiz', url: `${root}descobrir/` },
        ...RESOURCES.map(({ path, title }) => ({ title, url: root + path })),
        { title: 'Privacidade', url: `${root}privacidade/` },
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
