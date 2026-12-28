import type { Career } from '../data/careers.ts';
import { careersOf } from '../data/careers.ts';
import { CIRCLES } from '../data/circles.ts';
import { WOMEN } from '../data/women.ts';
import { pickWomen } from '../lib/pickWomen.ts';
import { CareerDetails } from './CareerDetails.tsx';
import { Explore } from './Explore.tsx';
import { Footer } from './Footer.tsx';
import { JoinInvite } from './JoinInvite.tsx';
import { PageHeader } from './PageHeader.tsx';
import { WomanItem } from './WomanItem.tsx';

/** Página de um cargo, para quem chega por uma busca. */
export function CareerPage({ career }: { career: Career }) {
  const circle = CIRCLES[career.circleId];
  const others = careersOf(career.circleId).filter(({ id }) => id !== career.id);

  return (
    <>
      <PageHeader title={career.title} root="../../">
        <p className="mt-6 max-w-[36rem] text-xl">{career.hook}: também é aí que ela trabalha.</p>
        <a href="../../descobrir/" className="button mt-8">Descobrir se combina comigo</a>
      </PageHeader>
      <main>
        <section className="bg-white px-5 py-14 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-7xl"><CareerDetails career={career} heading="h2" /></div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4vw,3.5rem)]">Mulheres de {circle.area.toLowerCase()}</h2>
          <ul className="mt-9 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {pickWomen(WOMEN, career.circleId, [], { amount: 4 }).map((woman) => <WomanItem key={woman.name} woman={woman} heading="h3" />)}
          </ul>
          <h2 className="mt-16 text-3xl">Na mesma área</h2>
          <p className="mt-2 flex flex-wrap gap-x-7">
            {others.map(({ id, title }) => <a key={id} href={`../../carreiras/${id}/`} className="link">{title}</a>)}
            <a href="../../carreiras/" className="link">Todos os cargos</a>
          </p>
        </section>
        <JoinInvite root="../../">Com o cadastro, você vê vagas desta área e conhece mulheres que vivem o mesmo momento.</JoinInvite>
        <Explore root="../../" current="carreiras/" />
      </main>
      <Footer root="../../" />
    </>
  );
}
