import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ANSWERS, CARDS, type Answer } from '../data/cards.ts';
import { AnswerRing, ARC_WIDTH } from './AnswerRing.tsx';

const SWIPE_DISTANCE = 80;

/** Direção em que o card sai: esquerda, para cima ou direita. */
const EXIT: Record<Answer, { x: number; y: number }> = {
  notyet: { x: -160, y: 0 },
  explore: { x: 0, y: -120 },
  already: { x: 160, y: 0 },
};

const cardVariants = {
  enter: { opacity: 0, scale: 0.8, x: 0, y: 0 },
  center: { opacity: 1, scale: 1, x: 0, y: 0 },
  exit: (answer: Answer) => ({ opacity: 0, ...EXIT[answer] }),
};

interface DeckProps {
  answers: Answer[];
  onAnswer: (answer: Answer) => void;
  onUndo: () => void;
  onSeeResult: () => void;
}

export function Deck({ answers, onAnswer, onUndo, onSeeResult }: DeckProps) {
  const [lastAnswer, setLastAnswer] = useState<Answer>('already');
  const index = answers.length;
  const card = CARDS[index];

  const answer = (value: Answer) => {
    setLastAnswer(value);
    onAnswer(value);
  };

  return (
    <section id="cards" className="overflow-hidden bg-voce px-5 py-14 sm:py-20" aria-labelledby="cards-title">
      <h2 id="cards-title" className="text-center text-3xl sm:text-4xl">Isso parece com você?</h2>
      <p className="mt-2 text-center">Sem nota e sem resposta certa.</p>

      <div className="relative mx-auto mt-8 aspect-square w-[min(100%,36rem,max(20rem,54svh))]">
        <AnswerRing answers={answers} />
        <div className="absolute inset-[11%] grid place-items-center" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" custom={lastAnswer} initial={false}>
            <motion.div
              key={index}
              custom={lastAnswer}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-full touch-pan-y text-center"
              drag={card ? 'x' : false}
              dragSnapToOrigin
              dragElastic={0.6}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, { offset }) => {
                if (offset.x > SWIPE_DISTANCE) answer('already');
                if (offset.x < -SWIPE_DISTANCE) answer('notyet');
              }}
            >
              {card ? (
                <>
                  <p className="text-base">{card.theme}, {index + 1} de {CARDS.length}</p>
                  <p className="mt-3 font-display text-[clamp(1.375rem,5.6vw,2.125rem)] leading-[1.14] font-semibold text-balance select-none">
                    {card.statement}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display text-[clamp(1.75rem,6vw,2.75rem)] leading-tight font-bold text-balance">
                    Seu círculo está completo.
                  </p>
                  <button type="button" className="button mt-6" autoFocus onClick={onSeeResult}>Ver resultado</button>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {card && (
        <div className="mx-auto mt-8 grid max-w-[50rem] gap-3 sm:grid-cols-3">
          {ANSWERS.map(({ id, label }) => (
            <button key={id} type="button" className="button gap-3 px-4 whitespace-nowrap" onClick={() => answer(id)}>
              <span aria-hidden="true" className="w-6 rounded-full bg-voce" style={{ height: ARC_WIDTH[id] * 2.2 }} />
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 h-11 text-center">
        {index > 0 && (
          <button type="button" className="link" onClick={onUndo}>Voltar um card</button>
        )}
      </div>
    </section>
  );
}
