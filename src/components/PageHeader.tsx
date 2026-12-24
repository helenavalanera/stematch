import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  children?: ReactNode;
}

/** Cabeçalho das páginas internas (pitch, perfil e privacidade). */
export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="bg-rosa px-5 pt-4 pb-14 sm:px-10 sm:pb-20">
      <div className="mx-auto max-w-7xl">
        <a href="../" className="link">Voltar ao STEMatch</a>
        <h1 className="mt-10 max-w-[14ch] text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] font-extrabold">{title}</h1>
        {children}
      </div>
    </header>
  );
}
