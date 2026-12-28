import type { CircleId } from '../data/cards.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { OpportunityList } from './OpportunityList.tsx';

/** Depois do resultado: o convite para entrar e as primeiras vagas da área dela. */
export function OurCommunity({ circleId }: { circleId: CircleId }) {
  return (
    <section id="comunidade" className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[16ch] text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Conheça a nossa comunidade</h2>
        {isAccountEnabled ? (
          <>
            <p className="mt-5 max-w-[38rem] text-xl">Ninguém precisa entrar em STEM sozinha. Aqui, a sua área vira um ponto de encontro:</p>
            <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-3">
              <li><strong className="font-display text-2xl">Pessoas</strong><p className="mt-1">Mulheres da sua área que vivem o mesmo momento. O contato só aparece quando as duas querem.</p></li>
              <li><strong className="font-display text-2xl">Oportunidades</strong><p className="mt-1">Vagas, freelas, bolsas e estudo fora, começando pelo que serve para você.</p></li>
              <li><strong className="font-display text-2xl">Direção</strong><p className="mt-1">Buscas de vaga prontas para a sua cidade.</p></li>
            </ul>
            <a href="../perfil/" className="button button-light mt-10">Entre para a nossa comunidade</a>
          </>
        ) : (
          <p className="mt-5 max-w-[38rem] text-xl">Ninguém precisa entrar em STEM sozinha. O cadastro ainda não abriu, mas as vagas da sua área e as comunidades abaixo já estão abertas, sem conta.</p>
        )}

        <h3 className="mt-16 text-3xl sm:text-4xl">Vagas da sua área</h3>
        <OpportunityList kind="job" circleIds={[circleId]} amount={3} />
        <a href="../vagas/" className="link mt-8">Ver todas as vagas, bolsas e cursos</a>
      </div>
    </section>
  );
}
