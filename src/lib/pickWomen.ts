import { CARDS, type Answer } from '../data/cards.ts';
import type { Region, Stage, Woman } from '../data/women.ts';

/** O que ela pode pedir no resultado: um lugar, um momento de carreira ou quem mudou de área. */
export type Preference = Region | Stage | 'switched';

export function matchesPreference(woman: Woman, preference: Preference): boolean {
  if (preference === 'switched') return woman.switched === true;
  return woman.region === preference || woman.stage === preference;
}

const CARD_POINTS: Record<Answer, number> = { already: 4, explore: 3, notyet: 0 };

/**
 * Monta o grupo de mulheres do resultado. Entram só as de áreas que combinam com o que ela marcou.
 * A cada escolha, ganha pontos quem traz um lugar ou um momento de carreira que ainda não
 * apareceu, para o grupo não ser todo igual. No máximo uma é pioneira.
 * A primeira posição vem das respostas: respostas iguais mostram o mesmo grupo.
 */
export function pickWomen(
  women: Woman[],
  answers: Answer[],
  { preference, seen = [], amount = 6 }: { preference?: Preference; seen?: string[]; amount?: number } = {},
): Woman[] {
  const points = new Map(CARDS.map((card, index) => [card.interest, CARD_POINTS[answers[index]] ?? 0]));
  const options = women.filter(
    (woman) =>
      (points.get(woman.interest) ?? 0) > 0 &&
      !seen.includes(woman.name) &&
      (!preference || matchesPreference(woman, preference)),
  );
  if (options.length === 0) return [];

  const start = answers.reduce((total, answer) => total * 3 + CARD_POINTS[answer], 0) % options.length;
  const queue = [...options.slice(start), ...options.slice(0, start)];
  const picked: Woman[] = [];

  const score = (woman: Woman) => {
    const repeats = (test: (other: Woman) => boolean) => picked.filter(test).length;
    return (
      (points.get(woman.interest) ?? 0) +
      (woman.links.length > 0 ? 1 : 0) -
      2 * repeats((other) => other.region === woman.region) -
      2 * repeats((other) => other.stage === woman.stage) -
      2 * repeats((other) => other.interest === woman.interest)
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
