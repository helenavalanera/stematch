import { Explore } from '../components/Explore.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { careersOf } from '../data/careers.ts';
import { TIMELINE } from '../data/circles.ts';
import { formatMoney } from '../lib/money.ts';
import { renderPage } from '../lib/renderPage.tsx';

renderPage(
  <>
    <PageHeader title="12 trabalhos que você talvez não chamasse de STEM">
      <p className="mt-6 max-w-[36rem] text-xl">Use esta página para imaginar o seu dia em STEM. Abra um trabalho e veja o que ela faz, quanto ganha e como começar.</p>
    </PageHeader>
    <main>
        <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 sm:px-10 sm:py-20">
      {TIMELINE.map((circle) => (
        <section key={circle.id} id={circle.id}>
          <h2 className="text-4xl">{circle.area}</h2>
          <ul className="mt-5 border-b-2 border-marinho">
            {careersOf(circle.id).map((career) => (
              <li key={career.id} className="grid items-center gap-x-10 gap-y-1 border-t-2 border-marinho py-5 md:grid-cols-[1.3fr_1fr_auto]">
                <p className="font-display text-2xl leading-tight font-semibold">{career.hook}</p>
                <a href={`../carreiras/${career.id}/`} className="link">{career.title}</a>
                <p>{formatMoney(career.salary.middle)} de {career.salary.middleLabel}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
        <JoinInvite>Com o cadastro, você recebe buscas de vaga prontas para a sua área e a sua cidade.</JoinInvite>
        <Explore current="carreiras/" />
      </main>
    <Footer root="../" />
  </>,
);
