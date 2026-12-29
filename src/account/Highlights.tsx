import { ExternalLink } from '../components/ExternalLink.tsx';
import { KindTag } from '../components/KindTag.tsx';
import { formatDate } from '../lib/dates.ts';
import { feedFor, suggestionsFor } from '../lib/feed.ts';
import type { Profile } from './supabase.ts';

/** O que ela vê primeiro ao entrar: sugestões para o perfil e as novidades. */
export function Highlights({ profile }: { profile: Profile }) {
  const suggestions = suggestionsFor(profile);

  return (
    <>
      {suggestions.length > 0 && (
        <section aria-labelledby="sugestoes" className="bg-white px-5 py-14 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 id="sugestoes" className="text-[clamp(2.25rem,5vw,4.5rem)]">Sugestões para você</h2>
            <ul className="mt-8 grid gap-6 lg:grid-cols-3">
              {suggestions.map(({ item, reasons }) => (
                <li key={item.organization + item.title} className="rounded-3xl border-2 border-marinho p-6">
                  <KindTag kind={item.kind} />
                  <h3 className="mt-3 text-2xl leading-tight">{item.title}, {item.organization}</h3>
                  {item.deadline && <p className="mt-1 font-semibold">Até {formatDate(item.deadline)}</p>}
                  <p className="mt-2 text-base">Aparece porque é {reasons.join(', ')}.</p>
                  <ExternalLink href={item.url}>{`Abrir ${item.organization}`}</ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section aria-labelledby="novidades" className="px-5 py-14 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 id="novidades" className="text-[clamp(2.25rem,5vw,4.5rem)]">Novidades</h2>
          <p className="mt-3">Notícias recentes e inscrições que fecham primeiro na sua área.</p>
          <ul className="mt-8 border-b-2 border-marinho">
            {feedFor(profile).map((entry) => (
              <li key={entry.item.url + entry.item.title} className="border-t-2 border-marinho py-6">
                {entry.type === 'news' ? (
                  <>
                    <span className="inline-block rounded-full border-2 border-marinho px-3 text-base font-semibold">Notícia</span>
                    <p className="mt-2 text-base">{entry.item.source}, {formatDate(entry.item.date)}</p>
                    <h3 className="mt-1 text-2xl leading-tight">{entry.item.title}</h3>
                    <p className="mt-2">{entry.item.summary}</p>
                    <ExternalLink href={entry.item.url}>Ler a notícia</ExternalLink>
                  </>
                ) : (
                  <>
                    <KindTag kind={entry.item.kind} />
                    <h3 className="mt-2 text-2xl leading-tight">{entry.item.title}, {entry.item.organization}</h3>
                    {entry.item.deadline && <p className="mt-1 font-semibold">Até {formatDate(entry.item.deadline)}</p>}
                    <p className="mt-2">{entry.item.description}</p>
                    <ExternalLink href={entry.item.url}>{`Abrir ${entry.item.organization}`}</ExternalLink>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
