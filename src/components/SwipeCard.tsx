import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect } from 'react';
import { CARDS, type Answer, type Card } from '../data/cards.ts';

const SWIPE_DISTANCE = 90;

/** Para onde o card voa: esquerda, cima ou direita. */
const EXIT: Record<Answer, { x: number; y: number }> = {
  notyet: { x: -460, y: 40 },
  explore: { x: 0, y: -420 },
  already: { x: 460, y: 40 },
};

const variants = {
  enter: { scale: 0.88, opacity: 0 },
  center: { scale: 1, opacity: 1 },
  exit: (answer: Answer) => ({ ...EXIT[answer], opacity: 0 }),
};

interface SwipeCardProps {
  card: Card;
  index: number;
  lastAnswer: Answer;
  onAnswer: (answer: Answer) => void;
}

export function SwipeCard({ card, index, lastAnswer, onAnswer }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 300], [-18, 18]);
  // A pergunta some antes de o rótulo da resposta aparecer, para não se sobreporem.
  const textOpacity = useTransform(x, [-60, -46, 46, 60], [0, 1, 1, 0]);
  const yesOpacity = useTransform(x, [60, SWIPE_DISTANCE], [0, 1]);
  const noOpacity = useTransform(x, [-SWIPE_DISTANCE, -60], [1, 0]);
  const prefersReducedMotion = useReducedMotion();
  const isFirst = index === 0;

  // O primeiro card balança uma vez para mostrar que dá para arrastar.
  useEffect(() => {
    if (!isFirst || prefersReducedMotion) return;
    const hint = animate(x, [0, 45, -45, 0], { delay: 0.9, duration: 1.1, ease: 'easeInOut' });
    return () => hint.stop();
  }, [isFirst, prefersReducedMotion, x]);

  return (
    <motion.div
      className="absolute inset-0 grid cursor-grab touch-pan-y place-items-center rounded-full bg-white p-[9%] text-center [container-type:inline-size] select-none active:cursor-grabbing"
      style={{ x, rotate }}
      custom={lastAnswer}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.32, ease: 'easeOut' }}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.8}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, { offset }) => {
        if (offset.x > SWIPE_DISTANCE) onAnswer('already');
        if (offset.x < -SWIPE_DISTANCE) onAnswer('notyet');
      }}
    >
      <motion.div style={{ opacity: textOpacity }}>
        <p className="text-base">{card.theme}, {index + 1} de {CARDS.length}</p>
        <p className="mt-2 font-display text-[clamp(1.0625rem,9.4cqw,2rem)] leading-[1.14] font-semibold text-balance">
          {card.statement}
        </p>
      </motion.div>
      <SwipeLabel opacity={yesOpacity}>Eu já faço</SwipeLabel>
      <SwipeLabel opacity={noOpacity}>Ainda não</SwipeLabel>
    </motion.div>
  );
}

function SwipeLabel({ opacity, children }: { opacity: ReturnType<typeof useMotionValue<number>>; children: string }) {
  return (
    <motion.span
      aria-hidden="true"
      style={{ opacity }}
      className="absolute inset-0 grid place-items-center rounded-full bg-marinho font-display text-4xl font-bold text-rosa"
    >
      {children}
    </motion.span>
  );
}
