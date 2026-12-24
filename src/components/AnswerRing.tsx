import { motion } from 'motion/react';
import { CARDS, type Answer } from '../data/cards.ts';
import { CIRCLES } from '../data/circles.ts';

const RADIUS = 47;
const SLICE = 360 / CARDS.length;
const GAP = 5;

/** Espessura do arco: quanto mais presente na vida dela, mais grosso. */
export const ARC_WIDTH: Record<Answer, number> = { already: 5, explore: 2.4, notyet: 0.9 };

function arcPath(index: number) {
  const point = (degrees: number) => {
    const radians = ((degrees - 90) * Math.PI) / 180;
    return `${50 + RADIUS * Math.cos(radians)} ${50 + RADIUS * Math.sin(radians)}`;
  };
  return `M ${point(index * SLICE + GAP / 2)} A ${RADIUS} ${RADIUS} 0 0 1 ${point((index + 1) * SLICE - GAP / 2)}`;
}

/** Cada resposta desenha um arco. Com as 8, o círculo se fecha. */
export function AnswerRing({ answers }: { answers: Answer[] }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 overflow-visible" aria-hidden="true">
      {CARDS.map((card, index) => (
        <g key={index} fill="none" strokeLinecap="round">
          <path
            d={arcPath(index)}
            stroke="var(--color-tinta)"
            strokeWidth={index === answers.length ? 1.2 : 0.6}
            strokeDasharray="0.1 2.6"
          />
          {answers[index] && (
            <motion.path
              d={arcPath(index)}
              stroke={CIRCLES[card.circleId].color}
              strokeWidth={ARC_WIDTH[answers[index]]}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
