import type { Answer, CircleId } from '../data/cards.ts';
import type { Woman } from '../data/women.ts';

/**
 * Escolhe as mulheres que aparecem no resultado, sempre dos círculos encontrados.
 * O ponto de partida na lista vem das respostas: respostas iguais mostram as mesmas
 * mulheres, respostas diferentes tendem a mostrar outras. `page` avança para o próximo grupo.
 */
export function pickWomen(women: Woman[], circleIds: CircleId[], answers: Answer[], page = 0, amount = 3): Woman[] {
  const options = women.filter((woman) => circleIds.includes(woman.circleId));
  if (options.length === 0) return [];

  const weights: Record<Answer, number> = { notyet: 0, explore: 1, already: 2 };
  const start = answers.reduce((total, answer) => total * 3 + weights[answer], 0);
  return Array.from(
    { length: Math.min(amount, options.length) },
    (_, index) => options[(start + page * amount + index) % options.length],
  );
}
