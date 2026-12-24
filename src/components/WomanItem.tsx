import { useId } from 'react';
import { WOMAN_PHOTOS } from '../data/womanPhotos.ts';
import { STAGES, type Woman } from '../data/women.ts';
import { ExternalLink } from './ExternalLink.tsx';

/** Uma mulher da lista: rosto, quem é, o que faz e onde acompanhar. */
export function WomanItem({ woman, heading: Heading }: { woman: Woman; heading: 'h2' | 'h3' }) {
  const nameId = useId();
  const photo = woman.photo && WOMAN_PHOTOS[woman.photo.file];

  return (
    <li className="flex gap-4 sm:gap-6">
      {photo ? (
        <img src={photo} alt="" width="176" height="176" loading="lazy" className="size-20 shrink-0 rounded-full border-4 border-marinho sm:size-28" />
      ) : (
        <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-marinho font-display text-4xl font-bold text-rosa sm:size-28 sm:text-5xl">
          {woman.name.charAt(0)}
        </span>
      )}
      <div className="min-w-0">
        <Heading id={nameId} className="font-display text-2xl leading-tight font-semibold">{woman.name}</Heading>
        <p className="mt-1 text-base">{woman.place}. {STAGES[woman.stage]}{woman.switched && ', mudou de área'}.</p>
        <p className="mt-2">{woman.note}</p>
        <ul aria-labelledby={nameId} className="mt-1 flex flex-wrap gap-x-5">
          {woman.links.map((link) => (
            <li key={link.url}><ExternalLink href={link.url}>{link.label}</ExternalLink></li>
          ))}
          <li><ExternalLink href={woman.source}>{woman.source.includes('wikipedia') ? 'Biografia' : 'Reportagem'}</ExternalLink></li>
        </ul>
        {woman.photo && photo && (
          <p className="text-sm break-words">
            Imagem: <a href={woman.photo.page} target="_blank" rel="noopener noreferrer" className="underline">{woman.photo.credit}</a>
          </p>
        )}
      </div>
    </li>
  );
}
