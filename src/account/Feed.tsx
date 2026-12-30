import { useState } from 'react';
import { CIRCLES } from '../data/circles.ts';
import { MARKET } from '../data/market.ts';
import { WOMEN } from '../data/women.ts';
import { formatDate } from '../lib/dates.ts';
import { deadlinesFor, feedFor, type Post } from '../lib/feed.ts';
import { formatMoney } from '../lib/money.ts';
import { pickWomen } from '../lib/pickWomen.ts';
import { useLikes } from '../lib/useLikes.ts';
import { OpportunityCard } from './OpportunityCard.tsx';
import type { Profile } from './supabase.ts';
import { Tabs } from './Tabs.tsx';

const FILTERS = { all: 'Tudo', opportunity: 'Oportunidades', news: 'Notícias', liked: 'Curtidas' };

/** O feed no centro e, ao lado, o que tem data ou serve de atalho. */
export function Feed({ profile }: { profile: Profile }) {
  const [filter, setFilter] = useState<keyof typeof FILTERS>('all');
  const { isLiked, toggle } = useLikes();
  const posts = feedFor(profile).filter((post) => filter === 'all' || (filter === 'liked' ? isLiked(post.id) : post.type === filter));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-7 xl:grid-cols-[minmax(0,1fr)_19rem]">
      <section aria-label="Feed">
        <Tabs label="Filtrar o feed" options={FILTERS} selected={filter} onSelect={setFilter} />
        <ul className="mt-4 space-y-4">
          {posts.map((post) => (
            <li key={post.id} className="panel">
              <PostCard post={post} isLiked={isLiked(post.id)} onLike={() => toggle(post.id)} />
            </li>
          ))}
        </ul>
        {posts.length === 0 && <p className="panel mt-4">{filter === 'liked' ? 'Você ainda não curtiu nada. O que você curtir fica guardado aqui.' : 'Nada por aqui agora.'}</p>}
      </section>

      <aside aria-label="Resumo" className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
        <Deadlines profile={profile} />
        <AreaPay profile={profile} />
        <Women profile={profile} />
      </aside>
    </div>
  );
}

function PostCard({ post, isLiked, onLike }: { post: Post; isLiked: boolean; onLike: () => void }) {
  const like = (
    <button type="button" aria-pressed={isLiked} onClick={onLike} className="min-h-11 rounded-full px-4 text-base font-semibold hover:bg-rosa-claro aria-pressed:bg-rosa">
      <span aria-hidden="true">{isLiked ? '♥' : '♡'}</span> {isLiked ? 'Curtido' : 'Curtir'}
    </button>
  );

  if (post.type === 'opportunity') return <OpportunityCard item={post.item} reasons={post.reasons}>{like}</OpportunityCard>;
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="rounded-md bg-marinho px-2.5 py-0.5 text-base font-semibold text-white">Notícia</span>
        <span className="text-base font-semibold">{post.item.source}, {formatDate(post.date)}</span>
      </div>
      <h3 className="mt-3 text-2xl leading-tight">{post.item.title}</h3>
      <p className="mt-2">{post.item.summary}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <a href={post.item.url} target="_blank" rel="noopener noreferrer" className="button button-small">Ler a notícia<span className="sr-only"> (abre em nova aba)</span></a>
        {like}
      </div>
    </>
  );
}

function Deadlines({ profile }: { profile: Profile }) {
  const items = deadlinesFor(profile);
  if (items.length === 0) return null;
  return (
    <section className="panel">
      <h2 className="text-xl">Prazos chegando</h2>
      <ul className="mt-3 space-y-3 text-base">
        {items.map((item) => (
          <li key={item.organization + item.title}><strong className="block">{formatDate(item.deadline!)}</strong>{item.title}, {item.organization}</li>
        ))}
      </ul>
      <a href="#vagas" className="link mt-2 text-base">Ver todas as vagas</a>
    </section>
  );
}

function AreaPay({ profile }: { profile: Profile }) {
  return (
    <section className="panel">
      <h2 className="text-xl">Quanto elas ganham</h2>
      <dl className="mt-3 space-y-2 text-base">
        {profile.circles.map((id) => (
          <div key={id} className="flex items-baseline justify-between gap-3">
            <dt>{CIRCLES[id].area}</dt>
            <dd className="font-display text-xl font-bold">{formatMoney(MARKET.areas[id].womenPay.middle)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm">Mediana delas por mês, em cargos de nível superior. IBGE.</p>
      <a href="#mercado" className="link text-base">Ver o mercado</a>
    </section>
  );
}

function Women({ profile }: { profile: Profile }) {
  return (
    <section className="panel">
      <h2 className="text-xl">Mulheres da sua área</h2>
      <ul className="mt-3 space-y-3 text-base">
        {pickWomen(WOMEN, profile.circles[0], [], { amount: 3 }).map((woman) => (
          <li key={woman.name}><strong className="block">{woman.name}</strong>{woman.place}</li>
        ))}
      </ul>
      <a href="#pessoas" className="link mt-2 text-base">Ver mais mulheres</a>
    </section>
  );
}
