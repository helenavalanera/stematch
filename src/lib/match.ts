import { CARDS, type Answer, type CircleId } from '../data/cards.ts';

const POINTS: Record<Answer, number> = { already: 2, explore: 1, notyet: 0 };

/**
 * Soma as respostas de cada círculo e devolve os mais próximos.
 * Em caso de empate, devolve todos os empatados: não escolhemos por ela.
 * Se todas as respostas forem "Ainda não", devolve uma lista vazia.
 */
export function findCircles(answers: Answer[]): CircleId[] {
  const totals = new Map<CircleId, number>();
  answers.forEach((answer, index) => {
    const { circleId } = CARDS[index];
    totals.set(circleId, (totals.get(circleId) ?? 0) + POINTS[answer]);
  });

  const highest = Math.max(0, ...totals.values());
  if (highest === 0) return [];
  return [...totals].filter(([, total]) => total === highest).map(([id]) => id);
}
