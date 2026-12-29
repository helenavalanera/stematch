import { NEWS, type NewsItem } from '../data/news.ts';
import { CHECKED_ON, KINDS, OPPORTUNITIES, suitsMoment, type Kind, type Opportunity } from '../data/opportunities.ts';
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

export type Activity =
  | { type: 'update'; id: string; date: string; kind: Kind; open: number }
  | { type: 'news'; id: string; date: string; item: NewsItem };

/**
 * O que mudou desde a última conferência, do mais recente para o mais antigo.
 * Um aviso por tipo de oportunidade (o que ela procura vem antes) e as últimas notícias.
 */
export function activitiesFor(profile: Interests, today = todayInBrasilia()): Activity[] {
  const open = openFor(profile, today);
  const wanted = (kind: Kind) => Number(profile.goals.includes(kind));

  const updates = (Object.keys(KINDS) as Kind[])
    .sort((a, b) => wanted(b) - wanted(a))
    .map((kind) => ({
      type: 'update' as const,
      id: `${kind}-${CHECKED_ON}`,
      date: CHECKED_ON,
      kind,
      open: open.filter((item) => item.kind === kind).length,
    }))
    .filter((update) => update.open > 0)
    .slice(0, 3);
  const news = [...NEWS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)
    .map((item) => ({ type: 'news' as const, id: item.url, date: item.date, item }));

  return [...updates, ...news].sort((a, b) => b.date.localeCompare(a.date));
}
