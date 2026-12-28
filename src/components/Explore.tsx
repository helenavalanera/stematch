import { RESOURCES } from '../data/resources.ts';
import type { Root } from './SiteNav.tsx';

/** `current` é o endereço da página aberta, que não precisa aparecer na lista. */
export function Explore({ root = '../', current }: { root?: Root; current?: string }) {
  return (
    <section id="explorar" className="bg-rosa px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Explore o STEMatch</h2>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {RESOURCES.filter(({ path }) => path !== current).map(({ path, title, purpose }) => (
            <li key={path} className="border-t-2 border-marinho">
              <a href={root + path} className="group block py-6">
                <span className="font-display text-[1.75rem] leading-tight font-bold underline decoration-2 underline-offset-5 group-hover:decoration-4">{title}</span>
                <span className="mt-1 block max-w-[30rem]">{purpose}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
