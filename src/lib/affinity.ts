import type { Kind } from '../data/opportunities.ts';
import type { Feeling, Moment } from '../data/profileOptions.ts';

/** A parte do perfil usada para comparar duas pessoas. */
export interface AffinityProfile {
  city: string;
  moment: Moment;
  feeling: Feeling | null;
  goals: Kind[];
  interests: string[];
}

export interface Affinity {
  sameMoment: boolean;
  sameFeeling: boolean;
  sameCity: boolean;
  goals: Kind[];
  interests: string[];
  /** Momento e sentimento pesam mais do que gostos. */
  score: number;
}

const simplify = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();

/** O segundo match: as duas já são do mesmo círculo; aqui vemos o que mais têm em comum. */
export function compareProfiles(me: AffinityProfile, other: AffinityProfile): Affinity {
  const sameMoment = me.moment === other.moment;
  const sameFeeling = me.feeling !== null && me.feeling === other.feeling;
  const sameCity = me.city.trim() !== '' && simplify(me.city) === simplify(other.city);
  const goals = other.goals.filter((goal) => me.goals.includes(goal));
  const interests = other.interests.filter((interest) => me.interests.includes(interest));
  const score = 3 * Number(sameMoment) + 3 * Number(sameFeeling) + 2 * Number(sameCity) + goals.length + interests.length;
  return { sameMoment, sameFeeling, sameCity, goals, interests, score };
}
