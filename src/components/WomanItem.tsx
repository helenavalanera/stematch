import type { Woman } from '../data/women.ts';
import { ExternalLink } from './ExternalLink.tsx';

export function WomanItem({ woman }: { woman: Woman }) {
  return (
    <li>
      <p className="font-display text-2xl leading-snug font-semibold">{woman.name}</p>
      <p className="mt-1 text-base">{woman.country}</p>
      <p className="mt-2">{woman.note}</p>
      <ExternalLink href={woman.source}>Conhecer a história</ExternalLink>
    </li>
  );
}
