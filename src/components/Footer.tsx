export function Footer() {
  return (
    <footer className="border-t border-[var(--theme-line)] bg-[var(--theme-canvas)]">
      <div className="h-[3px] w-full palette-ribbon" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[var(--theme-line)]">
          <div>
            <a
              href="#topo"
              className="font-serif text-xl font-semibold tracking-tight text-[var(--theme-ink)]"
            >
              STEMatch
            </a>
            <p className="text-sm text-[var(--theme-muted)] mt-1">
              O ponto de partida é o que você já vive — sem nota, perfil vocacional ou veredito.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--theme-muted)]"
          >
            <a href="#timeline" className="hover:text-[var(--theme-ink)] transition-colors whitespace-nowrap">
              Timeline
            </a>
            <a href="#match" className="hover:text-[var(--theme-ink)] transition-colors whitespace-nowrap">
              Círculos
            </a>
            <a href="#comunidades" className="hover:text-[var(--theme-ink)] transition-colors whitespace-nowrap">
              Comunidades
            </a>
            <a href="#oportunidades" className="hover:text-[var(--theme-ink)] transition-colors whitespace-nowrap">
              Oportunidades
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--theme-muted)]">
          <p>
            Fatos históricos conferidos em Encyclopædia Britannica, Computer History Museum, NASA,
            UFPR, Crea-PR, ABPN, Museu Nacional (UFRJ), Senado Federal e CNPq.
          </p>
          <p className="whitespace-nowrap">STEMatch · E se você já fizer parte?</p>
        </div>
      </div>
    </footer>
  );
}
