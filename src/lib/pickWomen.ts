import { CARDS, type Answer, type CircleId } from '../data/cards.ts';
import type { Region, Stage, Woman } from '../data/women.ts';

export type Moment = Stage | 'switched';

/** O que ela pode pedir: momentos de carreira e lugares. Lista vazia aceita todos. */
export interface WomenPreferences {
  moments: Moment[];
  places: Region[];
}

export const NO_PREFERENCES: WomenPreferences = { moments: [], places: [] };

export function matchesPreferences(woman: Woman, { moments, places }: WomenPreferences): boolean {
  return (
    (places.length === 0 || places.includes(woman.region)) &&
    (moments.length === 0 || moments.some((moment) => (moment === 'switched' ? woman.switched : woman.stage === moment)))
  );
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
  { preferences = NO_PREFERENCES, seen = [], amount = 6 }: { preferences?: WomenPreferences; seen?: string[]; amount?: number } = {},
): Woman[] {
  const marked = CARDS.filter((_, index) => answers[index] === 'yes').map((card) => card.interest);
  const options = women.filter(
    (woman) =>
      circleOf(woman) === circleId &&
      !seen.includes(woman.name) &&
      matchesPreferences(woman, preferences),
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
      (woman) => !picked.includes(woman) && (preferences.moments.includes('pioneer') || !hasPioneer || woman.stage !== 'pioneer'),
    );
    if (available.length === 0) break;
    picked.push(available.reduce((best, woman) => (score(woman) > score(best) ? woman : best)));
  }
  return picked;
}
