import { ExternalLink } from '../components/ExternalLink.tsx';
import { KindTag } from '../components/KindTag.tsx';
import { KINDS, type Kind } from '../data/opportunities.ts';
import { formatDate } from '../lib/dates.ts';
import { activitiesFor, suggestionsFor, type Activity } from '../lib/feed.ts';
import { useLikes } from '../lib/useLikes.ts';
import type { Profile } from './supabase.ts';

/** Leva até a lista daquele tipo, abrindo-a se estiver recolhida. */
function goTo(kind: Kind) {
  const target = document.getElementById(`tipo-${kind}`);
  if (target instanceof HTMLDetailsElement) target.open = true;
  target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

/** O que ela vê primeiro ao entrar: o feed de atividades e, ao lado, as sugestões. */
export function Highlights({ profile }: { profile: Profile }) {
  const suggestions = suggestionsFor(profile);
  const { isLiked, toggle } = useLikes();

  return (
    <div className="bg-rosa-claro px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby="feed">
          <h2 id="feed" className="text-[clamp(2rem,4vw,3.5rem)]">Seu feed</h2>
          <ul className="mt-6 space-y-4">
            {activitiesFor(profile).map((entry) => (
              <li key={entry.id} className="rounded-3xl border-2 border-marinho bg-white p-5 sm:p-6">
                <Post entry={entry} />
                <button type="button" aria-pressed={isLiked(entry.id)} onClick={() => toggle(entry.id)} className="mt-2 min-h-11 cursor-pointer rounded-full border-2 border-marinho px-5 text-base font-semibold aria-pressed:bg-marinho aria-pressed:text-white">
                  <span aria-hidden="true">{isLiked(entry.id) ? '♥ ' : '♡ '}</span>
                  {isLiked(entry.id) ? 'Curtido' : 'Curtir'}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {suggestions.length > 0 && (
          <aside aria-labelledby="sugestoes">
            <h2 id="sugestoes" className="text-3xl">Sugestões para você</h2>
            <ul className="mt-6 space-y-4">
              {suggestions.map(({ item, reasons }) => (
                <li key={item.organization + item.title} className="rounded-3xl border-2 border-marinho p-5">
                  <KindTag kind={item.kind} />
                  <h3 className="mt-3 text-xl leading-tight">{item.title}, {item.organization}</h3>
                  {item.deadline && <p className="mt-1 text-base font-semibold">Até {formatDate(item.deadline)}</p>}
                  <p className="mt-2 text-base">Aparece porque é {reasons.join(', ')}.</p>
                  <ExternalLink href={item.url}>{`Abrir ${item.organization}`}</ExternalLink>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}

function Post({ entry }: { entry: Activity }) {
  if (entry.type === 'news') {
    return (
      <>
        <span className="inline-block rounded-full border-2 border-marinho px-3 text-base font-semibold">Notícia</span>
        <p className="mt-2 text-base">{entry.item.source}, {formatDate(entry.date)}</p>
        <h3 className="mt-1 text-2xl leading-tight">{entry.item.title}</h3>
        <p className="mt-2">{entry.item.summary}</p>
        <div><ExternalLink href={entry.item.url}>Ler a notícia</ExternalLink></div>
      </>
    );
  }
  return (
    <>
      <KindTag kind={entry.kind} />
      <p className="mt-2 text-base">STEMatch, {formatDate(entry.date)}</p>
      <h3 className="mt-1 text-2xl leading-tight">{KINDS[entry.kind]}: lista atualizada</h3>
      <p className="mt-2">{entry.open === 1 ? '1 opção aberta' : `${entry.open} opções abertas`} na sua área.</p>
      <div>
        <button type="button" className="link" onClick={() => goTo(entry.kind)}>Conferir</button>
      </div>
    </>
  );
}
