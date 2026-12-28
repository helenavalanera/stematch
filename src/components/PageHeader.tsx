import type { ReactNode } from 'react';
import { SiteNav, type Root } from './SiteNav.tsx';

interface PageHeaderProps {
  title: string;
  root?: Root;
  children?: ReactNode;
}

/** Cabeçalho das páginas internas do site. */
export function PageHeader({ title, root = '../', children }: PageHeaderProps) {
  return (
    <header className="bg-rosa px-5 pt-3 pb-14 sm:px-10 sm:pb-20">
      <SiteNav root={root} />
      <div className="mx-auto max-w-7xl">
        <h1 className="mt-10 max-w-[14ch] text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] font-extrabold">{title}</h1>
        {children}
      </div>
    </header>
  );
}
