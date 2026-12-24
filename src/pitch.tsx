import '@fontsource-variable/gabarito';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './index.css';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Footer } from './components/Footer.tsx';

/** Código do vídeo no YouTube (o trecho depois de "v="). Vazio, a seção não aparece. */
const YOUTUBE_ID = '';

function Block({ title, color, children }: { title: string; color: string; children: ReactNode }) {
  return (
    <section className="px-5 py-16 text-white sm:px-10 sm:py-24" style={{ background: color }}>
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:gap-16">
        <h2 className="text-[clamp(2.25rem,5vw,4.5rem)]">{title}</h2>
        <div className="max-w-[38rem] space-y-5 text-xl">{children}</div>
      </div>
    </section>
  );
}

function Pitch() {
  return (
    <>
      <header className="bg-voce px-5 pt-4 pb-16 sm:px-10 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <a href="../" className="link">Voltar ao STEMatch</a>
          <h1 className="mt-14 max-w-[12ch] text-[clamp(3rem,9vw,8rem)] leading-[0.92] font-extrabold">
            STEM pode começar na sua rotina
          </h1>
          <dl className="mt-10 grid gap-6 text-xl sm:grid-cols-3">
            <div><dt>Participante</dt><dd className="font-semibold">Helena de Oliveira Valanera</dd></div>
            <div><dt>Projeto</dt><dd className="font-semibold">STEMatch</dd></div>
            <div><dt>Tema 03</dt><dd className="font-semibold">Plataforma de incentivo à entrada de mulheres em STEM</dd></div>
          </dl>
        </div>
      </header>

      <main>
        {YOUTUBE_ID && (
          <section className="bg-tinta px-5 py-16 sm:px-10" aria-label="Vídeo do pitch">
            <iframe
              className="mx-auto aspect-video w-full max-w-5xl"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
              title="Vídeo do pitch do STEMatch"
              allowFullScreen
            />
          </section>
        )}

        <Block title="O problema" color="var(--color-bertha)">
          <p>STEM parece um lugar distante, feito só de programadores, gênios da matemática e cientistas.</p>
          <p>Por isso, muitas mulheres nem chegam a considerar essas áreas: elas não se sentem parte.</p>
        </Block>

        <Block title="A solução" color="var(--color-ada)">
          <p>O STEMatch começa pelo que ela já vive. Primeiro, mostra quatro mulheres da ciência pelo que faziam no dia a dia.</p>
          <p>Depois, 8 cards sobre hobbies, séries e rotina. Cada resposta desenha um pedaço de um círculo. Quando ele se fecha, ela vê com quem a sua rotina conversa e quais comunidades pode visitar.</p>
          <p>Não é teste vocacional: não há nota, e um empate mostra todos os círculos empatados.</p>
        </Block>

        <Block title="Demonstração" color="var(--color-enedina)">
          <p>Conheça as quatro histórias, responda aos cards e chegue às comunidades. Não precisa de cadastro.</p>
          <p className="flex flex-wrap gap-x-7 gap-y-3">
            <a href="../" className="button button-light">Abrir o STEMatch</a>
            <a href="../#cards" className="link">Ir direto aos cards</a>
          </p>
        </Block>

        <Block title="Tecnologias" color="var(--color-tinta)">
          <p>React e TypeScript na interface, Tailwind CSS no visual, Motion nas transições e Vite na construção.</p>
          <p>É um site estático, sem login nem servidor próprio. As respostas ficam só no navegador de quem usa.</p>
          <p>As animações respeitam a preferência por menos movimento, e o fluxo funciona pelo teclado.</p>
        </Block>

        <Block title="A experiência de criar" color="var(--color-katherine)">
          <p>Eu cursava engenharia e ainda não sabia se STEM era para mim.</p>
          <p>Pesquisando, entendi que já praticava isso antes da faculdade, por exemplo mexendo com planilhas.</p>
          <p>O STEMatch nasceu dessa descoberta: a pergunta não é se você leva jeito, e sim se você já faz parte.</p>
        </Block>
      </main>
      <Footer><a className="link" href="../">Abrir o STEMatch</a></Footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Pitch />);
