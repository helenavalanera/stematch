import { useState } from 'react';
import { ArrowRight, Check, Copy, RotateCcw } from 'lucide-react';
import {
  AnswerType,
  CIRCLE_ORDER,
  CIRCLES,
  CircleId,
  SWIPE_CARDS,
} from '../data/stematchData';

interface MatchSectionProps {
  answers: Record<string, AnswerType>;
  primaryCircleId: CircleId | null;
  selectedFocusCircle: CircleId | null;
  onSelectFocusCircle: (circleId: CircleId) => void;
  onExploreCommunities: (circleId: CircleId) => void;
  onExploreOpportunities: (circleId: CircleId) => void;
  onResetDeck: () => void;
  onGoToSwipe: () => void;
}

export function MatchSection({
  answers,
  primaryCircleId,
  selectedFocusCircle,
  onSelectFocusCircle,
  onExploreCommunities,
  onExploreOpportunities,
  onResetDeck,
  onGoToSwipe,
}: MatchSectionProps) {
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);

  const handleCopyPhrase = async (cardId: string, phrase: string) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedCardId(cardId);
      window.setTimeout(() => {
        setCopiedCardId((current) => (current === cardId ? null : current));
      }, 1800);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  const answeredCount = Object.keys(answers).length;
  const activeCircleId = selectedFocusCircle ?? primaryCircleId;

  const getCircleCards = (circleId: CircleId) =>
    SWIPE_CARDS.filter(
      (card) =>
        card.circleId === circleId &&
        (answers[card.id] === 'already' || answers[card.id] === 'explore')
    );

  const otherCircleIds = activeCircleId
    ? CIRCLE_ORDER.filter((id) => id !== activeCircleId)
    : CIRCLE_ORDER;

  return (
    <section
      id="match"
      className="scroll-mt-16 py-16 sm:py-24 border-t border-[var(--theme-line)] bg-[var(--theme-surface)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-3">
            Seu match · Tem um começo para mim
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[var(--theme-ink)] leading-tight mb-3">
            {activeCircleId
              ? 'Um círculo principal — e todos os outros abertos'
              : 'Os quatro círculos esperam pela sua resposta'}
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)]">
            {activeCircleId
              ? 'Não é um rótulo fechado nem uma nota. Mostramos qual história mais ecoou com o que você marcou agora, para você saber por onde começar com leveza.'
              : 'Responda aos cards acima para ver qual círculo mais conversa com você hoje — ou clique em qualquer uma das mulheres abaixo para explorar diretamente.'}
          </p>
        </div>

        {/* Highlighted Primary Circle */}
        {activeCircleId ? (
          <div
            className={`rounded-xl border p-6 sm:p-10 mb-14 ${CIRCLES[activeCircleId].bgTintClass} ${CIRCLES[activeCircleId].borderTintClass}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-4">
                <div
                  className={`aspect-[3/4] max-w-[300px] mx-auto lg:mx-0 rounded-xl overflow-hidden bg-[var(--theme-surface)] border ${CIRCLES[activeCircleId].borderTintClass}`}
                >
                  {!failedPortraits[activeCircleId] ? (
                    <img
                      src={CIRCLES[activeCircleId].portrait}
                      alt={CIRCLES[activeCircleId].portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedPortraits((prev) => ({ ...prev, [activeCircleId]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <p className="font-serif text-2xl text-[var(--theme-ink)]">
                        {CIRCLES[activeCircleId].name}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-2">
                    <span className={`font-semibold ${CIRCLES[activeCircleId].textClass}`}>
                      {selectedFocusCircle && selectedFocusCircle !== primaryCircleId
                        ? 'Explorando outro círculo'
                        : 'Seu círculo principal'}
                    </span>
                    <span className="mx-2 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                    <span>{CIRCLES[activeCircleId].area}</span>
                    <span className="mx-2 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                    <span className="tabular-nums">{CIRCLES[activeCircleId].years}</span>
                  </p>

                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--theme-ink)] leading-tight mb-4">
                    {CIRCLES[activeCircleId].name}
                  </h3>

                  <p className="text-base leading-relaxed text-[var(--theme-ink)] max-w-2xl mb-4">
                    {CIRCLES[activeCircleId].matchInvitation}
                  </p>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)] max-w-2xl mb-7">
                    {CIRCLES[activeCircleId].startingPoint}
                  </p>

                  {/* Resonated cards + copyable resume bridge */}
                  {getCircleCards(activeCircleId).length > 0 && (
                    <div className={`pt-5 border-t mb-7 ${CIRCLES[activeCircleId].borderTintClass}`}>
                      <p className="text-xs font-medium text-[var(--theme-muted)] mb-3">
                        Como levar isso para o currículo ou LinkedIn
                      </p>
                      <ul className="space-y-4">
                        {getCircleCards(activeCircleId).map((card) => {
                          const isCopied = copiedCardId === card.id;
                          return (
                            <li key={card.id} className="text-sm">
                              <p className="text-[var(--theme-muted)] text-xs mb-1">
                                {answers[card.id] === 'already'
                                  ? 'Isso eu faço'
                                  : 'Quero experimentar'}
                                <span className="mx-1.5 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                                “{card.statement}”
                              </p>
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <p className="text-[var(--theme-ink)] font-medium">
                                  {card.resumePhrase}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => handleCopyPhrase(card.id, card.resumePhrase)}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--theme-muted)] hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
                                      Copiada
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                      Copiar frase
                                    </>
                                  )}
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onExploreOpportunities(activeCircleId)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap"
                  >
                    Ver cursos, bolsas e eventos
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onExploreCommunities(activeCircleId)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-[var(--theme-ink)] border border-[var(--theme-line-strong)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)] rounded-md transition-colors whitespace-nowrap"
                  >
                    Comunidades de {CIRCLES[activeCircleId].area}
                  </button>

                  {answeredCount > 0 && (
                    <button
                      type="button"
                      onClick={onResetDeck}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--theme-muted)] hover:text-[var(--theme-ink)] transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Refazer cards
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-[var(--theme-line)] bg-[var(--theme-canvas)] p-8 sm:p-10 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-lg">
              <p className="font-serif text-2xl text-[var(--theme-ink)] mb-2">
                {answeredCount === 0
                  ? 'Faça os 8 cards para descobrir seu círculo principal'
                  : 'Você marcou que ainda não viveu essas situações — tudo bem'}
              </p>
              <p className="text-sm leading-relaxed text-[var(--theme-muted)]">
                {answeredCount === 0
                  ? 'Leva menos de dois minutos e ajuda a apontar um primeiro passo acolhedor.'
                  : 'Escolha abaixo qualquer uma das quatro mulheres que mais despertou sua curiosidade para começar.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToSwipe}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              {answeredCount === 0 ? 'Responder aos cards' : 'Revisar os cards'}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* The other circles (always accessible) */}
        <div>
          <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-5">
            {activeCircleId
              ? 'Os outros círculos também fazem parte do seu caminho'
              : 'Os quatro círculos'}
          </p>

          <div
            className={`grid grid-cols-1 gap-8 ${
              otherCircleIds.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {otherCircleIds.map((circleId) => {
              const circle = CIRCLES[circleId];
              const echoed = getCircleCards(circleId);
              const isFailed = failedPortraits[circleId];

              return (
                <article
                  key={circleId}
                  className={`flex flex-col h-full pt-5 border-t-2 ${circle.borderTintClass}`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`w-16 h-20 rounded-lg overflow-hidden border shrink-0 ${circle.bgTintClass} ${circle.borderTintClass}`}
                    >
                      {!isFailed ? (
                        <img
                          src={circle.portrait}
                          alt={circle.portraitAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPortraits((prev) => ({ ...prev, [circleId]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full" />
                      )}
                    </div>
                    <div>
                      <p className={`text-xs font-semibold ${circle.textClass}`}>
                        {circle.area}
                      </p>
                      <h3 className="font-serif text-xl font-medium text-[var(--theme-ink)] leading-snug mt-0.5">
                        {circle.name}
                      </h3>
                      <p className="text-xs text-[var(--theme-muted)] tabular-nums mt-0.5">
                        {circle.years}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--theme-muted)] mb-4 flex-1">
                    {echoed.length > 0
                      ? echoed.length === 1
                        ? '1 resposta sua também conversou com este círculo.'
                        : `${echoed.length} respostas suas também conversaram com este círculo.`
                      : circle.inYourLife}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-4 text-sm">
                    <button
                      type="button"
                      onClick={() => onSelectFocusCircle(circleId)}
                      className={`font-medium ${circle.textClass} hover:underline underline-offset-4 whitespace-nowrap`}
                    >
                      Explorar círculo
                    </button>
                    <button
                      type="button"
                      onClick={() => onExploreCommunities(circleId)}
                      className="text-[var(--theme-muted)] hover:text-[var(--theme-ink)] transition-colors whitespace-nowrap"
                    >
                      Ver comunidades
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
