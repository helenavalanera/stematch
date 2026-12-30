import { NEWS, type NewsItem } from '../data/news.ts';
import { CHECKED_ON, OPPORTUNITIES, suitsMoment, type Kind, type Opportunity } from '../data/opportunities.ts';
import type { Moment } from '../data/profileOptions.ts';
import type { CircleId } from '../data/cards.ts';
import { todayInBrasilia } from './dates.ts';

export interface Interests {
  circles: CircleId[];
  moment: Moment;
  goals: Kind[];
}

export interface Suggestion {
  item: Opportunity;
  /** Por que ela está vendo isto. */
  reasons: string[];
}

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
        'é da sua área',
        ...(profile.goals.includes(item.kind) ? ['é o que você procura'] : []),
        ...(suitsMoment(item, profile.moment) ? ['combina com o seu momento'] : []),
      ],
    }));
}

/** As inscrições que vencem primeiro. */
export const deadlinesFor = (profile: Interests, today = todayInBrasilia(), amount = 3) =>
  openFor(profile, today).filter(({ deadline }) => deadline).sort(byDeadline).slice(0, amount);

export type Post =
  | { type: 'opportunity'; id: string; date: string; item: Opportunity; reasons: string[] }
  | { type: 'news'; id: string; date: string; item: NewsItem };

/** O feed: as oportunidades que mais combinam com ela, com uma notícia a cada duas. */
export function feedFor(profile: Interests, today = todayInBrasilia()): Post[] {
  const news = [...NEWS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((item) => ({ type: 'news' as const, id: item.url, date: item.date, item }));
  const opportunities = suggestionsFor(profile, today, 2 * news.length)
    .map(({ item, reasons }) => ({ type: 'opportunity' as const, id: item.organization + item.title, date: CHECKED_ON, item, reasons }));

  return [
    ...opportunities.flatMap((post, index) => (index % 2 === 1 && news[(index - 1) / 2] ? [post, news[(index - 1) / 2]] : [post])),
    ...news.slice(Math.floor(opportunities.length / 2)),
  ];
}
