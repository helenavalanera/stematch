import type { CircleId } from '../data/cards.ts';
import { CHECKED_ON, KINDS, type Kind } from '../data/opportunities.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { formatDate } from '../lib/dates.ts';
import { OpportunityList } from './OpportunityList.tsx';

/** Convite para entrar. Se o cadastro estiver desligado, as oportunidades aparecem aqui mesmo. */
export function Portal({ circleId }: { circleId: CircleId }) {
  return (
    <section id="portal" className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {isAccountEnabled ? (
          <>
            <h2 className="max-w-[16ch] text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Agora, onde você entra</h2>
            <p className="mt-5 max-w-[38rem] text-xl">Entre e diga em que momento você está. A partir daí, tudo fica do seu jeito:</p>
            <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-3">
              <li><strong className="font-display text-2xl">Oportunidades</strong><p className="mt-1">Vagas, freelas, bolsas e estudo fora, da sua área.</p></li>
              <li><strong className="font-display text-2xl">Pessoas</strong><p className="mt-1">Mulheres do seu círculo que vivem o mesmo momento.</p></li>
              <li><strong className="font-display text-2xl">Direção</strong><p className="mt-1">Buscas de vaga prontas para a sua cidade.</p></li>
            </ul>
            <a href="./perfil/" className="button button-light mt-10">Entrar no portal</a>
          </>
        ) : (
          <>
            <h2 className="max-w-[16ch] text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Agora, onde você entra</h2>
            <p className="mt-5 max-w-[38rem] text-xl">Conferido em {formatDate(CHECKED_ON)}. Datas e regras mudam: confirme no site oficial.</p>
            {(Object.keys(KINDS) as Kind[]).map((kind) => (
              <div key={kind} className="mt-14">
                <h3 className="text-3xl sm:text-4xl">{KINDS[kind]}</h3>
                <OpportunityList kind={kind} circleIds={[circleId]} />
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
