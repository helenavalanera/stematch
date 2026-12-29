import { OpportunityList } from '../components/OpportunityList.tsx';
import { CHECKED_ON, KINDS, type Kind } from '../data/opportunities.ts';
import { formatDate } from '../lib/dates.ts';
import type { Profile } from './supabase.ts';

/** O que ela disse procurar aparece aberto. O resto fica a um toque. */
export function Opportunities({ profile }: { profile: Profile }) {
  const kinds = Object.keys(KINDS) as Kind[];
  const wanted = profile.goals.length > 0 ? kinds.filter((kind) => profile.goals.includes(kind)) : kinds;
  const others = kinds.filter((kind) => !wanted.includes(kind));

  return (
    <section aria-labelledby="oportunidades" className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="oportunidades" className="text-[clamp(2.25rem,5vw,4.5rem)]">Oportunidades para você</h2>
        <p className="mt-4 max-w-[38rem]">Conferidas em {formatDate(CHECKED_ON)}. Datas e regras mudam: confirme no site oficial.</p>
        {wanted.map((kind) => (
          <div key={kind} id={`tipo-${kind}`} className="mt-12 scroll-mt-6">
            <h3 className="text-3xl sm:text-4xl">{KINDS[kind]}</h3>
            <OpportunityList kind={kind} circleIds={profile.circles} moment={profile.moment} />
          </div>
        ))}
        <div className="mt-12 empty:hidden">
          {others.map((kind) => (
            <details key={kind} id={`tipo-${kind}`} className="border-t-2 border-rosa last:border-b-2">
              <summary className="min-h-11 cursor-pointer py-4 font-display text-2xl font-semibold">{KINDS[kind]}</summary>
              <div className="pb-8"><OpportunityList kind={kind} circleIds={profile.circles} moment={profile.moment} /></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
