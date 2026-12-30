import type { Root } from './SiteNav.tsx';

interface JoinInviteProps {
  root?: Root;
  title?: string;
  /** O que ela ganha com o cadastro, a partir da página em que está. */
  children: string;
}

/** Convite para montar o espaço dela. Sem o Supabase, o espaço funciona só no navegador. */
export function JoinInvite({ root = '../', title = 'Descubra quais vagas combinam com você', children }: JoinInviteProps) {
  return (
    <section className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div className="max-w-[38rem]">
          <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-extrabold">{title}</h2>
          <p className="mt-4 text-xl">{children}</p>
        </div>
        <a href={`${root}perfil/`} className="button button-light">Montar meu espaço</a>
      </div>
    </section>
  );
}
