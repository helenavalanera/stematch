import { isAccountEnabled } from '../lib/config.ts';
import type { Root } from './SiteNav.tsx';

interface JoinInviteProps {
  root?: Root;
  /** O que ela ganha com o cadastro, a partir da página em que está. */
  children: string;
}

/** Convite para o cadastro. Enquanto ele estiver desligado, convida para o quiz. */
export function JoinInvite({ root = '../', children }: JoinInviteProps) {
  return (
    <section className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div className="max-w-[38rem]">
          <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-extrabold">{isAccountEnabled ? 'Fique por dentro' : 'Ainda não sabe a sua área?'}</h2>
          <p className="mt-4 text-xl">{isAccountEnabled ? children : 'Responda a 12 cards sobre o que você já fez e veja por onde começar.'}</p>
        </div>
        <a href={root + (isAccountEnabled ? 'perfil/' : 'descobrir/')} className="button button-light">{isAccountEnabled ? 'Criar meu cadastro' : 'Fazer o quiz'}</a>
      </div>
    </section>
  );
}
