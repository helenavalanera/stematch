import type { ReactNode } from 'react';
import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { isAccountEnabled } from '../lib/config.ts';
import { renderPage } from '../lib/renderPage.tsx';

/** Código do vídeo no YouTube (o trecho depois de "v="). Vazio, a seção não aparece. */
const YOUTUBE_ID = '';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="px-5 py-14 odd:bg-white sm:px-10 sm:py-20">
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
      <PageHeader title="STEM pode começar na sua rotina">
          <dl className="mt-10 grid gap-6 text-xl sm:grid-cols-3">
            <div><dt>Participante</dt><dd className="font-semibold">Helena de Oliveira Valanera</dd></div>
            <div><dt>Projeto</dt><dd className="font-semibold">STEMatch</dd></div>
            <div><dt>Tema 03</dt><dd className="font-semibold">Plataforma de incentivo à entrada de mulheres em STEM</dd></div>
          </dl>
      </PageHeader>

      <main>
        {YOUTUBE_ID && (
          <section className="bg-marinho px-5 py-16 sm:px-10" aria-label="Vídeo do pitch">
            <iframe
              className="mx-auto aspect-video w-full max-w-5xl"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
              title="Vídeo do pitch do STEMatch"
              allowFullScreen
            />
          </section>
        )}

        <Block title="O problema">
          <p>STEM parece um lugar distante, feito só de programadores, gênios da matemática e cientistas.</p>
          <p>Por isso, muitas mulheres nem chegam a considerar essas áreas: elas não se sentem parte.</p>
        </Block>

        <Block title="A solução">
          <p>O STEMatch começa pelo que ela já vive: 8 cards sobre hobbies, séries e rotina, para arrastar ou tocar.</p>
          <p>Cada resposta desenha um pedaço de um círculo. Quando ele se fecha, ela descobre com qual destas mulheres a sua rotina conversa: Ada Lovelace, Bertha Lutz, Enedina Marques ou Katherine Johnson. Em seguida, encontra comunidades reais para visitar.</p>
          {isAccountEnabled && <p>Quem quiser cria uma conta para guardar o círculo, ver vagas da sua área e conhecer mulheres com interesses parecidos.</p>}
          <p>Não é teste vocacional: não há nota, e um empate mostra todos os círculos empatados.</p>
        </Block>

        <Block title="Demonstração">
          <p>Responda aos cards, veja o resultado e chegue às comunidades, vagas e notícias. Não precisa de cadastro.</p>
          <p className="flex flex-wrap gap-x-7 gap-y-3">
            <a href="../" className="button">Abrir o STEMatch</a>
          </p>
        </Block>

        <Block title="Tecnologias">
          <p>React e TypeScript na interface, Tailwind CSS no visual, Motion nas transições e Vite na construção.</p>
          {isAccountEnabled ? (
            <p>O site é estático e fica na HostGator. Contas e perfis ficam no Supabase, com regras de acesso no próprio banco: só vê outras pessoas quem também aceita aparecer.</p>
          ) : (
            <p>É um site estático, hospedado na HostGator. As respostas ficam só no navegador de quem usa.</p>
          )}
          <p>As animações respeitam a preferência por menos movimento, e o fluxo funciona pelo teclado.</p>
        </Block>

        <Block title="A experiência de criar">
          <p>Eu cursava engenharia e ainda não sabia se STEM era para mim.</p>
          <p>Pesquisando, entendi que já praticava isso antes da faculdade, por exemplo mexendo com planilhas.</p>
          <p>O STEMatch nasceu dessa descoberta: a pergunta não é se você leva jeito, e sim se você já faz parte.</p>
        </Block>
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<Pitch />);
