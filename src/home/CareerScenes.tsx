import { CAREERS } from '../data/careers.ts';
import { EVERYDAY, UNEXPECTED, type Scene } from '../data/everyday.ts';
import { formatMoney } from '../lib/money.ts';

/** Do cotidiano para a profissão: cada cartão inteiro é um link para o cargo. */
export function CareerScenes() {
  return (
    <section id="carreiras" className="bg-white px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[16ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Quem fez isso trabalha com STEM</h2>
        <p className="mt-5 max-w-[38rem] text-xl">Comece por uma cena que você conhece e veja a profissão que está por trás dela.</p>

        <h3 className="mt-12 text-3xl">No seu dia</h3>
        <SceneList scenes={EVERYDAY} color="bg-rosa" />
        <h3 className="mt-12 text-3xl">Onde pouca gente procura</h3>
        <SceneList scenes={UNEXPECTED} color="bg-marinho text-white" />

        <a href="./carreiras/" className="button mt-10">Ver as {CAREERS.length} carreiras</a>
      </div>
    </section>
  );
}

function SceneList({ scenes, color }: { scenes: Scene[]; color: string }) {
  return (
    <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {scenes.map(({ scene, link, careerId }) => {
        const career = CAREERS.find(({ id }) => id === careerId)!;
        return (
          <li key={scene}>
            <a href={`./carreiras/${careerId}/`} className={`card-link flex h-full flex-col p-6 ${color}`}>
              <span className="font-display text-[1.75rem] leading-[1.05] font-bold text-balance">{scene}</span>
              <span className="mt-3 mb-8">{link}</span>
              <span className="mt-auto font-semibold underline decoration-2 underline-offset-4">{career.title}</span>
              <span className="text-base">{formatMoney(career.salary.middle)} de {career.salary.middleLabel}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
