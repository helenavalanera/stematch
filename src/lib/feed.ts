import { NEWS, type NewsItem } from '../data/news.ts';
import { OPPORTUNITIES, suitsMoment, type Kind, type Opportunity } from '../data/opportunities.ts';
import type { Moment } from '../data/profileOptions.ts';
import type { CircleId } from '../data/cards.ts';
import { todayInBrasilia } from './dates.ts';

interface Interests {
  circles: CircleId[];
  moment: Moment;
  goals: Kind[];
}

export interface Suggestion {
  item: Opportunity;
  /** Por que ela está vendo isto. */
  reasons: string[];
}

export type FeedEntry = { type: 'news'; item: NewsItem } | { type: 'opportunity'; item: Opportunity };

const byDeadline = (a: Opportunity, b: Opportunity) => (a.deadline ?? '9999').localeCompare(b.deadline ?? '9999');

const openFor = ({ circles }: Interests, today: string) =>
  OPPORTUNITIES.filter((item) => (!item.deadline || item.deadline >= today) && item.circleIds.some((id) => circles.includes(id)));

/** O que ela procura pesa mais que o momento; no empate, o prazo mais próximo. */
export function suggestionsFor(profile: Interests, today = todayInBrasilia(), amount = 3): Suggestion[] {
  const score = (item: Opportunity) => (profile.goals.includes(item.kind) ? 2 : 0) + (suitsMoment(item, profile.moment) ? 1 : 0) -
    // Vaga pensada para outro momento (pede experiência que ela não tem, por exemplo) perde lugar.
    (item.moments && !item.moments.includes(profile.moment) ? 2 : 0);

  return openFor(profile, today)
    .sort((a, b) => score(b) - score(a) || byDeadline(a, b))
    .slice(0, amount)
    .map((item) => ({
      item,
      reasons: [
        'da sua área',
        ...(profile.goals.includes(item.kind) ? ['é o que você procura'] : []),
        ...(suitsMoment(item, profile.moment) ? ['combina com o seu momento'] : []),
      ],
    }));
}

/** Notícias mais recentes, alternadas com as inscrições que fecham primeiro (sem repetir as sugestões). */
export function feedFor(profile: Interests, today = todayInBrasilia()): FeedEntry[] {
  const suggested = new Set(suggestionsFor(profile, today).map(({ item }) => item));
  const news = [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const closing = openFor(profile, today)
    .filter((item) => item.deadline && !suggested.has(item))
    .sort(byDeadline)
    .slice(0, 3);

  return news.flatMap((item, index): FeedEntry[] => [
    { type: 'news', item },
    ...(closing[index] ? [{ type: 'opportunity' as const, item: closing[index] }] : []),
  ]);
}
