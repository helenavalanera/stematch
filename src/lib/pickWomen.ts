import { CARDS, type Answer, type CircleId } from '../data/cards.ts';
import type { Region, Stage, Woman } from '../data/women.ts';

/** O que ela pode pedir no resultado: um lugar, um momento de carreira ou quem mudou de área. */
export type Preference = Region | Stage | 'switched';

export function matchesPreference(woman: Woman, preference: Preference): boolean {
  if (preference === 'switched') return woman.switched === true;
  return woman.region === preference || woman.stage === preference;
}

const CIRCLE_OF = new Map(CARDS.map((card) => [card.interest, card.circleId]));

export function circleOf(woman: Woman): CircleId | undefined {
  return CIRCLE_OF.get(woman.interest);
}

/**
 * Monta o grupo de mulheres do resultado, todas do círculo dela.
 * A cada escolha, ganha pontos quem traz um lugar ou um momento de carreira que ainda não
 * apareceu, para o grupo não ser todo igual. No máximo uma é pioneira.
 * A primeira posição vem das respostas: respostas iguais mostram o mesmo grupo.
 */
export function pickWomen(
  women: Woman[],
  circleId: CircleId,
  answers: Answer[],
  { preference, seen = [], amount = 6 }: { preference?: Preference; seen?: string[]; amount?: number } = {},
): Woman[] {
  const marked = CARDS.filter((_, index) => answers[index] === 'yes').map((card) => card.interest);
  const options = women.filter(
    (woman) =>
      circleOf(woman) === circleId &&
      !seen.includes(woman.name) &&
      (!preference || matchesPreference(woman, preference)),
  );
  if (options.length === 0) return [];

  const start = answers.reduce((total, answer) => total * 2 + (answer === 'yes' ? 1 : 0), 0) % options.length;
  const queue = [...options.slice(start), ...options.slice(0, start)];
  const picked: Woman[] = [];

  const score = (woman: Woman) => {
    const repeats = (test: (other: Woman) => boolean) => picked.filter(test).length;
    return (
      (marked.includes(woman.interest) ? 1 : 0) +
      (woman.links.length > 0 ? 1 : 0) +
      (woman.photo ? 1 : 0) -
      2 * repeats((other) => other.region === woman.region) -
      2 * repeats((other) => other.stage === woman.stage)
    );
  };

  while (picked.length < amount) {
    const hasPioneer = picked.some((woman) => woman.stage === 'pioneer');
    const available = queue.filter(
      (woman) => !picked.includes(woman) && (preference === 'pioneer' || !hasPioneer || woman.stage !== 'pioneer'),
    );
    if (available.length === 0) break;
    picked.push(available.reduce((best, woman) => (score(woman) > score(best) ? woman : best)));
  }
  return picked;
}
