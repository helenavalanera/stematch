import { INITIATIVES } from '../data/initiatives.ts';
import { openOpportunities, type Kind } from '../data/opportunities.ts';
import { TIMELINE } from '../data/circles.ts';
import { WOMEN } from '../data/women.ts';

const count = (kind: Kind) => openOpportunities(kind, { circleIds: TIMELINE.map(({ id }) => id) }).length;

const STEPS = [
  {
    title: 'Vagas e bolsas',
    text: `${count('job')} caminhos para vaga e estágio, ${count('scholarship')} para bolsas, além de cursos e estudo fora. O que venceu sai da lista.`,
    path: 'vagas/',
    action: 'Ver vagas e bolsas',
  },
  {
    title: 'Grupos e eventos',
    text: `${INITIATIVES.length} grupos, clubes e projetos em todos os estados, e um calendário para pôr na agenda.`,
    path: 'mapa/',
    action: 'Achar um grupo perto',
  },
  {
    title: 'Mulheres da área',
    text: `${WOMEN.length} mulheres de lugares e momentos de carreira diferentes, com o link para acompanhar cada uma.`,
    path: 'mulheres/',
    action: 'Conhecer as mulheres',
  },
];

/** O fim da página inicial: três caminhos e o convite para o espaço dela. */
export function NextSteps() {
  return (
    <section id="proximos-passos" className="bg-rosa px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Por onde continuar</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map(({ title, text, path, action }) => (
            <li key={path} className="flex flex-col items-start rounded-3xl bg-white p-7">
              <h3 className="text-3xl">{title}</h3>
              <p className="mt-3 mb-7">{text}</p>
              <a href={`./${path}`} className="button mt-auto">{action}</a>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-3xl bg-marinho p-7 text-white sm:p-10">
          <div className="max-w-[40rem]">
            <h3 className="text-[clamp(1.75rem,3vw,2.5rem)]">Descubra quais vagas e grupos combinam com você</h3>
            <p className="mt-3">No seu espaço, as notícias, as vagas e os grupos já vêm escolhidos pela sua área e pelo seu momento.</p>
          </div>
          <a href="./perfil/" className="button button-light">Montar meu espaço</a>
        </div>
      </div>
    </section>
  );
}
