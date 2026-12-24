import { ArrowUpRight, Bookmark, Check } from 'lucide-react';
import {
  CIRCLE_ORDER,
  CIRCLES,
  CircleId,
  COMMUNITIES,
  GENTLE_FIRST_STEPS,
  OPPORTUNITIES,
} from '../data/stematchData';

export type CommunityFilter = 'all' | CircleId | 'saved';

interface CommunitiesSectionProps {
  activeFilter: CommunityFilter;
  matchedCircleId: CircleId | null;
  onFilterChange: (filter: CommunityFilter) => void;
  savedCommunityIds: string[];
  savedOpportunityIds: string[];
  onToggleSaveCommunity: (communityId: string) => void;
  selectedStepIds: string[];
  onToggleStep: (stepId: string) => void;
}

export function CommunitiesSection({
  activeFilter,
  matchedCircleId,
  onFilterChange,
  savedCommunityIds,
  savedOpportunityIds,
  onToggleSaveCommunity,
  selectedStepIds,
  onToggleStep,
}: CommunitiesSectionProps) {
  const filteredCommunities = COMMUNITIES.filter((community) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'saved') return savedCommunityIds.includes(community.id);
    return community.circleId === activeFilter;
  });

  const savedCommunities = COMMUNITIES.filter((c) => savedCommunityIds.includes(c.id));
  const savedOpportunities = OPPORTUNITIES.filter((o) =>
    savedOpportunityIds.includes(o.id)
  );

  return (
    <section
      id="comunidades"
      className="scroll-mt-16 py-16 sm:py-24 border-t border-[var(--theme-line)] bg-[var(--theme-canvas)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[var(--theme-line)]">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-3">
              Comunidades reais · Sei para onde ir
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[var(--theme-ink)] leading-tight mb-3">
              {activeFilter !== 'all' && activeFilter !== 'saved'
                ? `Comunidades de ${CIRCLES[activeFilter].area}`
                : 'Onde continuar essa conversa de verdade'}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)]">
              {activeFilter !== 'all' && activeFilter !== 'saved'
                ? `Grupos reais conectados ao círculo de ${CIRCLES[activeFilter].name} — abertos para ouvir, aprender e participar no seu ritmo.`
                : 'Iniciativas brasileiras e globais onde mulheres se encontram para aprender, trocar histórias e dar o primeiro passo sem precisar saber tudo antes.'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar comunidades por círculo"
            className="flex flex-wrap items-center gap-1 p-1 bg-[var(--theme-surface-muted)] rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-[var(--theme-surface)] text-[var(--theme-ink)]'
                  : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
              }`}
            >
              Todas
            </button>
            {CIRCLE_ORDER.map((circleId) => {
              const circle = CIRCLES[circleId];
              return (
                <button
                  key={circleId}
                  type="button"
                  onClick={() => onFilterChange(circleId)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeFilter === circleId
                      ? 'bg-[var(--theme-surface)] text-[var(--theme-ink)]'
                      : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                  }`}
                >
                  {circle.shortName}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onFilterChange('saved')}
              className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'saved'
                  ? 'bg-[var(--theme-surface)] text-[var(--theme-ink)]'
                  : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
              }`}
            >
              Salvas{savedCommunityIds.length > 0 ? ` (${savedCommunityIds.length})` : ''}
            </button>
          </div>
        </div>

        {matchedCircleId && activeFilter === matchedCircleId && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--theme-muted)]">
            <p>
              Mostrando primeiro as comunidades ligadas ao círculo de{' '}
              <span className={`font-semibold ${CIRCLES[matchedCircleId].textClass}`}>
                {CIRCLES[matchedCircleId].name}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className="font-medium text-[var(--theme-ink)] underline underline-offset-4 hover:text-[var(--theme-accent)] whitespace-nowrap"
            >
              Ver todas as 12 comunidades
            </button>
          </div>
        )}

        {filteredCommunities.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-xl text-[var(--theme-ink)] mb-2">
              Nenhuma comunidade salva ainda
            </p>
            <p className="text-sm text-[var(--theme-muted)] mb-5">
              Salve as que chamarem sua atenção para voltar aqui quando quiser dar o primeiro passo.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className="px-4 py-2 text-sm font-medium text-[var(--theme-accent)] border border-[var(--theme-line-strong)] hover:bg-[var(--theme-accent-soft)] rounded-md transition-colors whitespace-nowrap"
            >
              Ver todas as comunidades
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {filteredCommunities.map((community) => {
              const circle = CIRCLES[community.circleId];
              const isSaved = savedCommunityIds.includes(community.id);

              return (
                <article
                  key={community.id}
                  className={`flex flex-col h-full pt-5 border-t-2 ${circle.borderTintClass}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="text-xs text-[var(--theme-muted)]">
                      <span className={`font-semibold ${circle.textClass}`}>
                        {circle.area}
                      </span>
                      <span className="mx-1.5 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                      <span>{community.formatLabel}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onToggleSaveCommunity(community.id)}
                      aria-label={
                        isSaved
                          ? `Remover ${community.name} das salvas`
                          : `Salvar ${community.name}`
                      }
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isSaved
                          ? 'text-[var(--theme-accent)]'
                          : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                      }`}
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        fill={isSaved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                      {isSaved ? 'Salva' : 'Salvar'}
                    </button>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[var(--theme-ink)] mb-1.5">
                    {community.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--theme-muted)] mb-4 flex-1">
                    {community.description}
                  </p>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--theme-ink)] mb-5">
                    <span className="font-medium text-[var(--theme-muted)]">Primeiro passo: </span>
                    {community.firstStepTip}
                  </p>

                  <div className="mt-auto">
                    <a
                      href={community.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm font-medium ${circle.textClass} hover:opacity-80 underline underline-offset-4 transition-opacity whitespace-nowrap`}
                    >
                      Visitar {community.domainLabel}
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Gentle action planner */}
        <div className="mt-16 pt-12 border-t border-[var(--theme-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-2">
                Seu próximo passo, sem pressa
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--theme-ink)] leading-snug mb-3">
                Pequenas escolhas abrem espaço real
              </h3>
              <p className="text-sm leading-relaxed text-[var(--theme-muted)]">
                Marque uma intenção simples que caiba na sua semana. Fica tudo guardado apenas
                neste navegador.
              </p>

              {(savedCommunities.length > 0 || savedOpportunities.length > 0) && (
                <div className="mt-6 pt-5 border-t border-[var(--theme-line)] space-y-4">
                  {savedCommunities.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-[var(--theme-muted)] mb-2">
                        Comunidades salvas
                      </p>
                      <ul className="space-y-1.5">
                        {savedCommunities.map((item) => (
                          <li key={item.id}>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--theme-accent)] hover:underline underline-offset-4"
                            >
                              {item.name}
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {savedOpportunities.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-[var(--theme-muted)] mb-2">
                        Oportunidades salvas
                      </p>
                      <ul className="space-y-1.5">
                        {savedOpportunities.map((item) => (
                          <li key={item.id}>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--theme-accent)] hover:underline underline-offset-4"
                            >
                              {item.organization} — {item.title}
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 divide-y divide-[var(--theme-line)]">
              {GENTLE_FIRST_STEPS.map((step) => {
                const isChecked = selectedStepIds.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => onToggleStep(step.id)}
                    aria-pressed={isChecked}
                    className="w-full text-left py-4 first:pt-0 last:pb-0 flex items-start gap-4 group"
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[var(--theme-accent)] border-[var(--theme-accent)] text-white'
                          : 'bg-[var(--theme-surface)] border-[var(--theme-line-strong)] group-hover:border-[var(--theme-accent)]'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                    <div>
                      <p
                        className={`text-sm sm:text-[15px] font-medium transition-colors ${
                          isChecked ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-ink)]'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="text-sm text-[var(--theme-muted)] leading-relaxed mt-1">
                        {step.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
