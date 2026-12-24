import { useId } from 'react';
import { STAGES, type Woman } from '../data/women.ts';
import { ExternalLink } from './ExternalLink.tsx';

/** Uma mulher da lista: quem é, o que faz e onde acompanhar. */
export function WomanItem({ woman, heading: Heading }: { woman: Woman; heading: 'h2' | 'h4' }) {
  const nameId = useId();

  return (
    <li>
      <Heading id={nameId} className="font-display text-2xl leading-tight font-semibold">{woman.name}</Heading>
      <p className="mt-1 text-base">{woman.place}. {STAGES[woman.stage]}{woman.switched && ', mudou de área'}.</p>
      <p className="mt-2">{woman.note}</p>
      <ul aria-labelledby={nameId} className="mt-1 flex flex-wrap gap-x-5">
        {woman.links.map((link) => (
          <li key={link.url}><ExternalLink href={link.url}>{link.label}</ExternalLink></li>
        ))}
        <li><ExternalLink href={woman.source}>{woman.source.includes('wikipedia') ? 'Biografia' : 'Reportagem'}</ExternalLink></li>
      </ul>
    </li>
  );
}
