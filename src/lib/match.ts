import { CARDS, type Answer, type CircleId } from '../data/cards.ts';

/** Todas as áreas têm o mesmo número de cards. */
export const CARDS_PER_CIRCLE = CARDS.filter((card) => card.circleId === 'ada').length;

/** Quantos "Já fiz" ela deu em cada área. */
export function countByCircle(answers: Answer[]): Record<CircleId, number> {
  const totals: Record<CircleId, number> = { ada: 0, bertha: 0, enedina: 0, katherine: 0 };
  answers.forEach((answer, index) => {
    if (answer === 'yes') totals[CARDS[index].circleId] += 1;
  });
  return totals;
}

/**
 * Devolve a área com mais "Já fiz".
 * Se houver empate, devolve todas as empatadas, e ela escolhe entre elas.
 * Se todas as respostas forem "Não fiz", devolve uma lista vazia.
 */
export function findCircles(answers: Answer[]): CircleId[] {
  const totals = countByCircle(answers);
  const highest = Math.max(...Object.values(totals));
  if (highest === 0) return [];
  return (Object.keys(totals) as CircleId[]).filter((id) => totals[id] === highest);
}

/** O círculo dela: o vencedor ou, em caso de empate, o que ela escolheu. */
export function findCircle(answers: Answer[], choice: CircleId | null): CircleId | null {
  if (answers.length < CARDS.length) return null;
  const circles = findCircles(answers);
  if (circles.length > 1) return choice && circles.includes(choice) ? choice : null;
  return circles[0] ?? null;
}
