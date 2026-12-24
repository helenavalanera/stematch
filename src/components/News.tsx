import { NEWS } from '../data/news.ts';
import { formatDate } from '../lib/dates.ts';
import { ExternalLink } from './ExternalLink.tsx';

export function News() {
  const [latest, ...others] = NEWS;

  return (
    <section id="noticias" className="bg-white px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Notícias</h2>
        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[1.3fr_1fr]">
          <article>
            <p>{latest.source}, {formatDate(latest.date)}</p>
            <h3 className="mt-2 text-[clamp(2rem,4vw,3.5rem)]">{latest.title}</h3>
            <p className="mt-4 max-w-[38rem] text-xl">{latest.summary}</p>
            <ExternalLink href={latest.url}>{`Ler em ${latest.source}`}</ExternalLink>
          </article>
          <div className="space-y-10">
            {others.map((item) => (
              <article key={item.url}>
                <p>{item.source}, {formatDate(item.date)}</p>
                <h3 className="mt-1 text-2xl leading-tight">{item.title}</h3>
                <p className="mt-2">{item.summary}</p>
                <ExternalLink href={item.url}>{`Ler em ${item.source}`}</ExternalLink>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
