import { CARDS, type Answer, type CircleId } from '../data/cards.ts';

/**
 * Conta os "Já fiz" de cada círculo e devolve os mais próximos.
 * Se houver empate, devolve todos os empatados, e ela escolhe entre eles.
 * Se todas as respostas forem "Não fiz", devolve uma lista vazia.
 */
export function findCircles(answers: Answer[]): CircleId[] {
  const totals = new Map<CircleId, number>();
  answers.forEach((answer, index) => {
    const { circleId } = CARDS[index];
    totals.set(circleId, (totals.get(circleId) ?? 0) + (answer === 'yes' ? 1 : 0));
  });

  const highest = Math.max(0, ...totals.values());
  if (highest === 0) return [];
  return [...totals].filter(([, total]) => total === highest).map(([id]) => id);
}

/** O círculo dela: o vencedor ou, em caso de empate, o que ela escolheu. */
export function findCircle(answers: Answer[], choice: CircleId | null): CircleId | null {
  if (answers.length < CARDS.length) return null;
  const circles = findCircles(answers);
  if (circles.length > 1) return choice && circles.includes(choice) ? choice : null;
  return circles[0] ?? null;
}
