import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  hasMatch: boolean;
  onStartInvitation: () => void;
  onGoToMatch: () => void;
}

const NAV_LINKS = [
  { href: '#timeline', label: 'Timeline' },
  { href: '#match', label: 'Círculos' },
  { href: '#comunidades', label: 'Comunidades' },
  { href: '#oportunidades', label: 'Oportunidades' },
];

export function Header({ hasMatch, onStartInvitation, onGoToMatch }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handlePrimaryClick = () => {
    setMenuOpen(false);
    if (hasMatch) {
      onGoToMatch();
    } else {
      onStartInvitation();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--theme-canvas)]/95 backdrop-blur-sm border-b border-[var(--theme-line)]">
      {/* Subtle 3px chromatic ribbon uniting amarelo, rosa, lilás e azul */}
      <div className="h-[3px] w-full palette-ribbon" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="font-serif text-[22px] font-semibold tracking-tight text-[var(--theme-ink)] whitespace-nowrap shrink-0"
        >
          STEMatch
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--theme-muted)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--theme-ink)] hover:underline underline-offset-4 decoration-[var(--theme-line-strong)] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {hasMatch ? 'Ver meu círculo' : 'E você?'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[var(--theme-ink)] hover:bg-[var(--theme-surface-muted)] transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[var(--theme-line)] bg-[var(--theme-canvas)]">
          <nav aria-label="Menu móvel" className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-base font-medium text-[var(--theme-ink)] hover:text-[var(--theme-accent)] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="mt-3 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap"
            >
              {hasMatch ? 'Ver meu círculo' : 'E você?'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
