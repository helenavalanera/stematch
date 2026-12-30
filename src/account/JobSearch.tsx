import { ExternalLink } from '../components/ExternalLink.tsx';
import { careersOf } from '../data/careers.ts';
import type { Moment } from '../data/profileOptions.ts';
import type { Profile } from './supabase.ts';

const TIPS: Record<Moment, string> = {
  first: 'Sem experiência formal? Trabalho de faculdade, projeto pessoal e voluntariado entram no currículo. Diga o que você fez e o que mudou.',
  switch: 'Não esconda a carreira anterior. Escreva uma linha ligando o que você já fazia ao que a vaga pede.',
  return: 'Conte a pausa em uma frase, sem se desculpar, e diga o que estudou ou fez para voltar.',
  growing: 'Troque a lista de tarefas por resultados: o que melhorou, para quem e quanto.',
};

const linkedInSearch = (term: string, city: string) =>
  `https://www.linkedin.com/jobs/search/?${new URLSearchParams({ keywords: term, location: city.trim() || 'Brasil' })}`;

const gupySearch = (term: string) => `https://portal.gupy.io/job-search/term=${encodeURIComponent(term)}`;

/** Buscas prontas para os cargos do círculo dela e um roteiro curto. */
export function JobSearch({ profile }: { profile: Profile }) {
  const careers = profile.circles.flatMap(careersOf);

  return (
    <div className="mt-4 grid items-start gap-4 xl:grid-cols-2">
          <section className="panel">
            <h2 className="mb-4 text-2xl">Como procurar vaga sem se perder</h2>
          <ol className="list-decimal space-y-4 pl-6">
            <li><strong>Leia três vagas antes de se candidatar.</strong> Anote as palavras que se repetem e use as que são verdade no seu currículo.</li>
            <li><strong>Separe o que é obrigatório do que é desejável.</strong> Faltar um item desejável não elimina você.</li>
            <li><strong>{TIPS[profile.moment]}</strong></li>
            <li><strong>Fale com alguém da área antes de enviar.</strong> Uma pergunta curta e específica funciona melhor do que pedir emprego.</li>
            <li><strong>Desconfie de vaga que cobra taxa ou pede dados bancários no início.</strong> Confira o endereço da empresa antes de responder.</li>
          </ol>
          </section>
          <section className="panel">
            <h2 className="text-2xl">Buscas prontas{profile.city && ` em ${profile.city}`}</h2>
            <p className="mt-2 text-base">A busca da Gupy abre com vagas de todo o país.</p>
            <ul className="mt-4 border-b-2 border-marinho">
              {careers.map(({ id, title, searchTerms: [term] }) => (
                <li key={id} className="flex flex-wrap items-center justify-between gap-x-6 border-t-2 border-marinho py-2">
                  <span>{title}</span>
                  <span className="flex gap-x-5">
                    <ExternalLink href={linkedInSearch(term, profile.city)}>LinkedIn</ExternalLink>
                    <ExternalLink href={gupySearch(term)}>Gupy</ExternalLink>
                  </span>
                </li>
              ))}
            </ul>
          </section>
    </div>
  );
}
