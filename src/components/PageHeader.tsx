import type { ReactNode } from 'react';
import { SiteNav, type Root } from './SiteNav.tsx';

interface PageHeaderProps {
  title: string;
  root?: Root;
  children?: ReactNode;
  /** Cabeçalho baixo, para o conteúdo aparecer logo (área logada). */
  compact?: boolean;
}

/** Cabeçalho das páginas internas do site. */
export function PageHeader({ title, root = '../', children, compact }: PageHeaderProps) {
  return (
    <header className={`bg-rosa px-5 pt-3 sm:px-10 ${compact ? 'pb-8' : 'pb-14 sm:pb-20'}`}>
      <SiteNav root={root} />
      <div className="mx-auto max-w-7xl">
        <h1 className={`max-w-[14ch] leading-[0.95] font-extrabold ${compact ? 'mt-5 text-[clamp(2.25rem,5vw,4rem)]' : 'mt-10 text-[clamp(2.75rem,8vw,7rem)]'}`}>{title}</h1>
        {children}
      </div>
    </header>
  );
}
