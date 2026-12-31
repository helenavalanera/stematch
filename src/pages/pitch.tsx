import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { MARKET } from '../data/market.ts';
import { YOUTUBE_ID } from '../data/pitch.ts';
import { renderPage } from '../lib/renderPage.tsx';

const SUMMARY = [
  { title: 'O problema', text: `De cada 100 pessoas que trabalham em STEM no Brasil, ${MARKET.brazil.womenShare} são mulheres. Muitas nem chegam a considerar essas áreas.` },
  { title: 'A proposta', text: 'Um quiz com 12 situações do dia a dia mostra a área com mais afinidade. Depois vêm mulheres da área, carreiras, salários e oportunidades.' },
  { title: 'Para quem', text: 'Mulheres que ainda não veem ciência, tecnologia, engenharia ou matemática como um caminho possível.' },
];

renderPage(
  <>
    <PageHeader title="Pitch do STEMatch" compact>
      <p className="mt-4 max-w-[38rem] text-xl">Apresentação do projeto para o hackathon Tech Sisters. Tema 03: plataforma de incentivo à entrada de mulheres em STEM.</p>
    </PageHeader>
    <main>
      <section aria-label="Vídeo do pitch" className="bg-marinho px-5 py-10 text-white sm:px-10 sm:py-14">
        <div className="mx-auto max-w-5xl">
          {YOUTUBE_ID ? (
            <>
              <iframe
                className="aspect-video w-full rounded-md"
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
                title="Vídeo do pitch do STEMatch"
                allowFullScreen
              />
              <p className="mt-4"><a href={`https://www.youtube.com/watch?v=${YOUTUBE_ID}`} target="_blank" rel="noopener noreferrer" className="underline">Assistir no YouTube<span className="sr-only"> (abre em nova aba)</span></a></p>
            </>
          ) : (
            <p className="grid aspect-video place-items-center rounded-md border-2 border-rosa p-6 text-center text-xl">O vídeo do pitch entra aqui em breve.</p>
          )}
        </div>
      </section>

      <section aria-label="Resumo do projeto" className="px-5 py-14 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 md:grid-cols-3">
            {SUMMARY.map(({ title, text }) => (
              <div key={title}>
                <h2 className="text-3xl">{title}</h2>
                <p className="mt-3 text-lg">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <a href="../" className="button">Fazer o quiz</a>
            <a href="https://github.com/helenavalanera/stematch" target="_blank" rel="noopener noreferrer" className="button button-outline">Ver o código<span className="sr-only"> (abre em nova aba)</span></a>
          </div>
        </div>
      </section>
    </main>
    <Footer root="../" />
  </>,
);
