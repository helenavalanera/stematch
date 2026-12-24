import { ArrowUpRight, Bookmark } from 'lucide-react';
import {
  CAREER_MOMENT_LABELS,
  CIRCLE_ORDER,
  CIRCLES,
  CircleId,
  OPPORTUNITIES,
  OPPORTUNITY_KIND_LABELS,
  OpportunityKind,
} from '../data/stematchData';

export type OpportunityCircleFilter = 'all' | CircleId | 'saved';
export type OpportunityKindFilter = 'all' | OpportunityKind;
export type OpportunityMomentFilter = 'all' | 'inicio' | 'transicao';

interface OpportunitiesSectionProps {
  circleFilter: OpportunityCircleFilter;
  kindFilter: OpportunityKindFilter;
  momentFilter: OpportunityMomentFilter;
  matchedCircleId: CircleId | null;
  savedOpportunityIds: string[];
  onCircleFilterChange: (filter: OpportunityCircleFilter) => void;
  onKindFilterChange: (filter: OpportunityKindFilter) => void;
  onMomentFilterChange: (filter: OpportunityMomentFilter) => void;
  onToggleSaveOpportunity: (id: string) => void;
}

const KIND_OPTIONS: { id: OpportunityKindFilter; label: string }[] = [
  { id: 'all', label: 'Todos os formatos' },
  { id: 'curso', label: 'Cursos' },
  { id: 'bolsa', label: 'Bolsas' },
  { id: 'bootcamp', label: 'Bootcamps' },
  { id: 'evento', label: 'Eventos' },
  { id: 'mentoria', label: 'Mentorias' },
];

const MOMENT_OPTIONS: { id: OpportunityMomentFilter; label: string }[] = [
  { id: 'all', label: 'Qualquer momento' },
  { id: 'inicio', label: 'Início de carreira' },
  { id: 'transicao', label: 'Transição de carreira' },
];

export function OpportunitiesSection({
  circleFilter,
  kindFilter,
  momentFilter,
  matchedCircleId,
  savedOpportunityIds,
  onCircleFilterChange,
  onKindFilterChange,
  onMomentFilterChange,
  onToggleSaveOpportunity,
}: OpportunitiesSectionProps) {
  const filteredOpportunities = OPPORTUNITIES.filter((item) => {
    if (circleFilter === 'saved' && !savedOpportunityIds.includes(item.id)) return false;
    if (
      circleFilter !== 'all' &&
      circleFilter !== 'saved' &&
      item.circleId !== circleFilter
    ) {
      return false;
    }
    if (kindFilter !== 'all' && !item.kinds.includes(kindFilter)) return false;
    if (
      momentFilter !== 'all' &&
      item.moment !== 'ambos' &&
      item.moment !== momentFilter
    ) {
      return false;
    }
    return true;
  });

  const hasActiveSubFilters = kindFilter !== 'all' || momentFilter !== 'all';

  return (
    <section
      id="oportunidades"
      className="scroll-mt-16 py-16 sm:py-24 border-t border-[var(--theme-line)] bg-[var(--theme-surface)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-3">
            Curadoria de vagas e portas de entrada
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[var(--theme-ink)] leading-tight mb-3">
            {circleFilter !== 'all' && circleFilter !== 'saved'
              ? `Cursos, bolsas e eventos em ${CIRCLES[circleFilter].area}`
              : 'Cursos, bolsas, bootcamps e eventos nas 4 áreas'}
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)]">
            Iniciativas reais com portas abertas para quem está começando ou em transição de
            carreira. Como editais abrem e fecham ao longo do ano, cada card leva direto à página
            oficial para você conferir datas atualizadas.
          </p>
        </div>

        {/* Multi-axis clean interactive filter toolbar */}
        <div className="pb-8 mb-10 border-b border-[var(--theme-line)] space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Circle filter */}
            <div
              role="group"
              aria-label="Filtrar oportunidades por círculo"
              className="flex flex-wrap items-center gap-1 p-1 bg-[var(--theme-surface-muted)] rounded-lg self-start"
            >
              <button
                type="button"
                onClick={() => onCircleFilterChange('all')}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  circleFilter === 'all'
                    ? 'bg-[var(--theme-surface)] text-[var(--theme-ink)]'
                    : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                }`}
              >
                Todos
              </button>
              {CIRCLE_ORDER.map((circleId) => (
                <button
                  key={circleId}
                  type="button"
                  onClick={() => onCircleFilterChange(circleId)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    circleFilter === circleId
                      ? 'bg-[var(--theme-surface)] text-[var(--theme-ink)]'
                      : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                  }`}
                >
                  {CIRCLES[circleId].shortName}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onCircleFilterChange('saved')}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  circleFilter === 'saved'
                    ? 'bg-[var(--theme-surface)] text-[var(--theme-ink)]'
                    : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                }`}
              >
                Salvas{savedOpportunityIds.length > 0 ? ` (${savedOpportunityIds.length})` : ''}
              </button>
            </div>

            {/* Moment filter */}
            <div
              role="group"
              aria-label="Filtrar por momento de carreira"
              className="flex flex-wrap items-center gap-1 p-1 bg-[var(--theme-surface-muted)] rounded-lg self-start lg:self-auto"
            >
              {MOMENT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onMomentFilterChange(option.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    momentFilter === option.id
                      ? 'bg-[var(--theme-surface)] text-[var(--theme-ink)]'
                      : 'text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Kind filter (clean underline/text tabs) */}
          <div
            role="group"
            aria-label="Filtrar por formato"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm"
          >
            {KIND_OPTIONS.map((option) => {
              const active = kindFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onKindFilterChange(option.id)}
                  className={`pb-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[var(--theme-accent)] text-[var(--theme-ink)] font-semibold'
                      : 'border-transparent text-[var(--theme-muted)] hover:text-[var(--theme-ink)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {matchedCircleId && circleFilter === matchedCircleId && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--theme-muted)]">
            <p>
              Mostrando oportunidades ligadas ao círculo de{' '}
              <span className={`font-semibold ${CIRCLES[matchedCircleId].textClass}`}>
                {CIRCLES[matchedCircleId].name}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => onCircleFilterChange('all')}
              className="font-medium text-[var(--theme-ink)] underline underline-offset-4 hover:text-[var(--theme-accent)] whitespace-nowrap"
            >
              Ver todas as 4 áreas
            </button>
          </div>
        )}

        {filteredOpportunities.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-xl text-[var(--theme-ink)] mb-2">
              {circleFilter === 'saved'
                ? 'Nenhuma oportunidade salva ainda'
                : 'Nenhuma oportunidade nesse recorte agora'}
            </p>
            <p className="text-sm text-[var(--theme-muted)] mb-5">
              {circleFilter === 'saved'
                ? 'Salve cursos, bolsas, bootcamps ou eventos para montar sua lista tranquila de inscrição.'
                : 'Experimente limpar um dos filtros de formato ou momento para ver mais opções.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onCircleFilterChange('all');
                if (hasActiveSubFilters) {
                  onKindFilterChange('all');
                  onMomentFilterChange('all');
                }
              }}
              className="px-4 py-2 text-sm font-medium text-[var(--theme-accent)] border border-[var(--theme-line-strong)] hover:bg-[var(--theme-accent-soft)] rounded-md transition-colors whitespace-nowrap"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {filteredOpportunities.map((item) => {
              const circle = CIRCLES[item.circleId];
              const isSaved = savedOpportunityIds.includes(item.id);
              const kindsText = item.kinds.map((k) => OPPORTUNITY_KIND_LABELS[k]).join(' / ');

              return (
                <article
                  key={item.id}
                  className={`flex flex-col h-full pt-5 border-t-2 ${circle.borderTintClass}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="text-xs text-[var(--theme-muted)]">
                      <span className={`font-semibold ${circle.textClass}`}>
                        {circle.area}
                      </span>
                      <span className="mx-1.5 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                      <span>{kindsText}</span>
                      <span className="mx-1.5 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                      <span>{CAREER_MOMENT_LABELS[item.moment]}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onToggleSaveOpportunity(item.id)}
                      aria-label={
                        isSaved
                          ? `Remover ${item.title} das salvas`
                          : `Salvar ${item.title}`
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

                  <p className="text-xs font-medium text-[var(--theme-muted)] mb-1">
                    {item.organization}
                    <span className="mx-1.5 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                    <span>{item.cadenceLabel}</span>
                  </p>

                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--theme-ink)] leading-snug mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--theme-muted)] mb-4 flex-1">
                    {item.description}
                  </p>

                  <p className="text-xs sm:text-[13px] text-[var(--theme-ink)] leading-relaxed mb-5">
                    <span className="font-medium text-[var(--theme-muted)]">O que conta aqui: </span>
                    {item.entryNote}
                  </p>

                  <div className="mt-auto">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm font-medium ${circle.textClass} hover:opacity-80 underline underline-offset-4 transition-opacity whitespace-nowrap`}
                    >
                      Acompanhar em {item.domainLabel}
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-12 pt-6 border-t border-[var(--theme-line)] text-xs text-[var(--theme-muted)]">
          Curadoria conferida em fontes oficiais. Sempre verifique prazos, critérios de inscrição e
          disponibilidade de turmas diretamente na página da organização.
        </p>
      </div>
    </section>
  );
}
