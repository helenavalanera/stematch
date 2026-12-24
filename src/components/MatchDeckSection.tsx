import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Undo2, Check } from 'lucide-react';
import {
  AnswerType,
  CIRCLES,
  SWIPE_CARDS,
  SwipeCardItem,
} from '../data/stematchData';

interface MatchDeckSectionProps {
  answers: Record<string, AnswerType>;
  currentIndex: number;
  lastAnsweredCard: SwipeCardItem | null;
  lastAnswerType: AnswerType | null;
  onAnswer: (cardId: string, answer: AnswerType) => void;
  onUndo: () => void;
  onReset: () => void;
  onGoToMatch: () => void;
}

const SWIPE_THRESHOLD_X = 92;
const SWIPE_THRESHOLD_Y = -82;

const ANSWER_LABELS: Record<AnswerType, string> = {
  notyet: 'Ainda não vivi isso',
  explore: 'Quero experimentar',
  already: 'Isso eu faço',
};

export function MatchDeckSection({
  answers,
  currentIndex,
  lastAnsweredCard,
  lastAnswerType,
  onAnswer,
  onUndo,
  onReset,
  onGoToMatch,
}: MatchDeckSectionProps) {
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [exitDirection, setExitDirection] = useState<AnswerType | null>(null);
  const startPointRef = useRef<{ x: number; y: number } | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const totalCards = SWIPE_CARDS.length;
  const isComplete = currentIndex >= totalCards;
  const activeCard = !isComplete ? SWIPE_CARDS[currentIndex] : null;
  const nextCard = currentIndex + 1 < totalCards ? SWIPE_CARDS[currentIndex + 1] : null;
  const thirdCard = currentIndex + 2 < totalCards ? SWIPE_CARDS[currentIndex + 2] : null;
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.min(100, (currentIndex / totalCards) * 100);

  const triggerAnswer = (answer: AnswerType) => {
    if (!activeCard || exitDirection) return;
    setExitDirection(answer);
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
    window.setTimeout(() => {
      onAnswer(activeCard.id, answer);
      setExitDirection(null);
    }, 200);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!sectionRef.current || isComplete) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const isInView =
        rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (!isInView) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'BUTTON' ||
        tag === 'A'
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        triggerAnswer('already');
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        triggerAnswer('notyet');
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        triggerAnswer('explore');
      } else if (
        (event.key === 'z' || event.key === 'Z' || event.key === 'Backspace') &&
        answeredCount > 0
      ) {
        event.preventDefault();
        onUndo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!activeCard || exitDirection) return;
    if ((event.target as HTMLElement).closest('button')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    startPointRef.current = { x: event.clientX, y: event.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !startPointRef.current) return;
    const dx = event.clientX - startPointRef.current.x;
    const dy = event.clientY - startPointRef.current.y;
    setDragOffset({ x: dx, y: Math.min(40, dy) });
  };

  const handlePointerEnd = () => {
    if (!isDragging) return;
    const { x, y } = dragOffset;
    startPointRef.current = null;
    setIsDragging(false);

    if (x >= SWIPE_THRESHOLD_X) {
      triggerAnswer('already');
    } else if (x <= -SWIPE_THRESHOLD_X) {
      triggerAnswer('notyet');
    } else if (y <= SWIPE_THRESHOLD_Y && Math.abs(x) < SWIPE_THRESHOLD_X) {
      triggerAnswer('explore');
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  const previewDirection: AnswerType | null =
    exitDirection ??
    (dragOffset.x >= 45
      ? 'already'
      : dragOffset.x <= -45
        ? 'notyet'
        : dragOffset.y <= -45 && Math.abs(dragOffset.x) < 45
          ? 'explore'
          : null);

  const cardTransform = (() => {
    if (exitDirection === 'already') {
      return 'translate3d(420px, -20px, 0) rotate(11deg)';
    }
    if (exitDirection === 'notyet') {
      return 'translate3d(-420px, -20px, 0) rotate(-11deg)';
    }
    if (exitDirection === 'explore') {
      return 'translate3d(0, -340px, 0) scale(0.96)';
    }
    const rotate = Math.max(-10, Math.min(10, dragOffset.x / 20));
    return `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${rotate}deg)`;
  })();

  const cardOpacity = exitDirection ? 0 : 1;

  const alreadyCount = Object.values(answers).filter((a) => a === 'already').length;
  const exploreCount = Object.values(answers).filter((a) => a === 'explore').length;

  return (
    <section
      ref={sectionRef}
      id="swipe"
      className="scroll-mt-16 py-16 sm:py-24 border-t border-[var(--theme-line)] bg-[var(--theme-surface-alt)] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial instructions + immediate whisper */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)] mb-3">
              Hobbies, séries e rotina
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[var(--theme-ink)] leading-tight mb-4">
              Qual dessas situações parece com você?
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)] max-w-md mb-8">
              Arraste o card, clique nas opções ou use as setas do teclado. O objetivo não é
              avaliar você — é notar o que já faz parte da sua vida.
            </p>

            {/* Four-color progress ribbon */}
            <div className="max-w-md mb-8">
              <div className="flex items-baseline justify-between text-xs sm:text-[13px] mb-2">
                <span className="font-medium text-[var(--theme-ink)] tabular-nums">
                  {isComplete
                    ? `${totalCards} de ${totalCards} respondidos`
                    : `Card ${currentIndex + 1} de ${totalCards}`}
                </span>
                <span className="text-[var(--theme-muted)] tabular-nums">
                  {answeredCount > 0
                    ? `${alreadyCount} faço · ${exploreCount} quero testar`
                    : 'Sem certo ou errado'}
                </span>
              </div>
              <div className="h-2 w-full bg-[var(--theme-line)] rounded-full overflow-hidden">
                <div
                  className="h-full palette-ribbon transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Quiet immediate reflection whisper */}
            <div
              aria-live="polite"
              className="min-h-[88px] pt-5 border-t border-[var(--theme-line)] max-w-md"
            >
              {lastAnsweredCard && lastAnswerType ? (
                <div key={`${lastAnsweredCard.id}-${lastAnswerType}`} className="card-appear">
                  <p className="text-xs font-medium text-[var(--theme-muted)] mb-1">
                    {ANSWER_LABELS[lastAnswerType]}
                    <span className="mx-1.5 text-[var(--theme-sep)]" aria-hidden="true">·</span>
                    <span className={CIRCLES[lastAnsweredCard.circleId].textClass}>
                      {CIRCLES[lastAnsweredCard.circleId].name}
                    </span>
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--theme-ink)]">
                    {lastAnswerType === 'notyet'
                      ? 'Tudo bem não ter vivido isso — cada círculo tem portas bem diferentes.'
                      : lastAnsweredCard.whisper}
                  </p>
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-[var(--theme-muted)]">
                  A cada resposta, mostramos de forma leve com qual das quatro mulheres aquela
                  situação conversa.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={onUndo}
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--theme-muted)] hover:text-[var(--theme-ink)] transition-colors whitespace-nowrap"
                >
                  <Undo2 className="w-4 h-4" aria-hidden="true" />
                  Desfazer último card
                </button>
              )}

              {answeredCount > 0 && !isComplete && (
                <button
                  type="button"
                  onClick={onGoToMatch}
                  className="font-medium text-[var(--theme-accent)] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  Ver meu círculo agora
                </button>
              )}
            </div>
          </div>

          {/* Interactive card stack */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {!isComplete && activeCard ? (
              <div className="w-full max-w-[520px]">
                <div className="relative h-[360px] sm:h-[380px] w-full touch-none select-none">
                  {thirdCard && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-line)] opacity-50"
                      style={{ transform: 'translateY(18px) scale(0.94)' }}
                    />
                  )}
                  {nextCard && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-line)] opacity-85"
                      style={{ transform: 'translateY(9px) scale(0.97)' }}
                    />
                  )}

                  <div
                    key={activeCard.id}
                    role="region"
                    aria-label={`Card ${currentIndex + 1} de ${totalCards}: ${activeCard.statement}`}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerEnd}
                    onPointerCancel={handlePointerEnd}
                    className={`absolute inset-0 rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-line-strong)] overflow-hidden p-7 sm:p-9 flex flex-col justify-between cursor-grab active:cursor-grabbing ${
                      isDragging ? '' : 'swipe-card-transition'
                    }`}
                    style={{
                      transform: cardTransform,
                      opacity: cardOpacity,
                    }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs sm:text-[13px] font-medium text-[var(--theme-muted)]">
                        {activeCard.categoryLabel}
                      </p>
                      <span className="text-xs font-medium text-[var(--theme-muted)] tabular-nums">
                        {activeCard.number} / {totalCards}
                      </span>
                    </div>

                    <div className="my-auto py-6">
                      {previewDirection && (
                        <p
                          className={`text-xs font-semibold mb-3 ${
                            previewDirection === 'already'
                              ? 'text-[var(--circle-bertha-text)]'
                              : previewDirection === 'explore'
                                ? 'text-[var(--circle-ada-text)]'
                                : 'text-[var(--theme-muted)]'
                          }`}
                        >
                          {previewDirection === 'already'
                            ? 'Solte para marcar: Isso eu faço'
                            : previewDirection === 'explore'
                              ? 'Solte para marcar: Quero experimentar'
                              : 'Solte para marcar: Ainda não vivi'}
                        </p>
                      )}
                      <h3 className="font-serif text-[22px] sm:text-[26px] font-medium text-[var(--theme-ink)] leading-[1.3] tracking-tight">
                        “{activeCard.statement}”
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-[var(--theme-muted)]">
                        {activeCard.hint}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--theme-line)] flex items-center justify-between text-xs text-[var(--theme-muted)]">
                      <span>Arraste para os lados ou para cima</span>
                      <span>Siga no seu ritmo</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => triggerAnswer('notyet')}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-medium text-[var(--theme-muted)] bg-[var(--theme-surface)] border border-[var(--theme-line)] hover:border-[var(--theme-line-strong)] hover:text-[var(--theme-ink)] rounded-md transition-colors whitespace-nowrap"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Ainda não vivi
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerAnswer('explore')}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-medium text-[var(--circle-ada-text)] bg-[var(--circle-ada-bg)] border border-[var(--circle-ada-border)] hover:opacity-90 rounded-md transition-opacity whitespace-nowrap"
                  >
                    <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Quero experimentar
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerAnswer('already')}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap"
                  >
                    Isso eu faço
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-3 text-center text-xs text-[var(--theme-muted)] hidden sm:block">
                  Atalhos do teclado: ← Ainda não vivi · ↑ Quero experimentar · → Isso eu faço
                </p>
              </div>
            ) : (
              <div className="w-full max-w-[520px] rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-line-strong)] p-8 sm:p-10 card-appear">
                <div className="w-10 h-10 rounded-md bg-[var(--theme-accent-soft)] text-[var(--theme-accent)] flex items-center justify-center mb-6">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--theme-ink)] leading-tight mb-3">
                  Você percorreu os {totalCards} cards
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--theme-muted)] mb-6">
                  Agora você pode ver o círculo principal que mais conversou com as suas respostas
                  — e também conhecer os outros três caminhos abertos para você.
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <button
                    type="button"
                    onClick={onGoToMatch}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] rounded-md transition-colors whitespace-nowrap"
                  >
                    Ver meu círculo principal
                  </button>

                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[var(--theme-muted)] border border-[var(--theme-line)] hover:border-[var(--theme-line-strong)] hover:text-[var(--theme-ink)] rounded-md transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Refazer cards
                  </button>
                </div>

                <p className="pt-5 border-t border-[var(--theme-line)] text-xs text-[var(--theme-muted)]">
                  Sem nota, sem rótulo fechado e sem veredito sobre aptidão.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
