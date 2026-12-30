import type { ReactNode } from 'react';
import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { Stories } from '../components/Stories.tsx';
import { MARKET } from '../data/market.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { formatMoney } from '../lib/money.ts';
import { renderPage } from '../lib/renderPage.tsx';

/** Código do vídeo no YouTube (o trecho depois de "v="). Vazio, a seção não aparece. */
const YOUTUBE_ID = '';

const { womenShare, womenPay, menPay } = MARKET.brazil;

function Block({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="px-5 py-14 sm:px-10 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:gap-16">
        <h2 className="text-[clamp(2.25rem,5vw,4.5rem)]">{title}</h2>
        <div className="max-w-[38rem] space-y-5 text-xl">{children}</div>
      </div>
    </section>
  );
}

renderPage(
    <>
      <PageHeader title="Por que o STEMatch existe">
        <p className="mt-6 max-w-[38rem] text-xl">Para mulheres que ainda não se veem em ciência, tecnologia, engenharia e matemática.</p>
      </PageHeader>
      <main>
        <Block title="Por que criei o STEMatch">
          <p>Eu cursava engenharia e ainda não sabia se STEM era para mim.</p>
          <p>Pesquisando, entendi que já praticava isso antes da faculdade, por exemplo mexendo com planilhas.</p>
          <p>O STEMatch nasceu daí. Em vez de perguntar se você leva jeito, ele pergunta o que você já fez.</p>
          <p className="text-base">Helena de Oliveira Valanera, criadora do STEMatch</p>
        </Block>

        <section id="problema" className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-10 lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">De cada 100 pessoas em STEM, {womenShare} são mulheres</h2>
              <p className="mt-6 max-w-[34rem] text-xl">STEM parece um lugar distante, feito só de programadores, gênios da matemática e cientistas. Muitas mulheres nem chegam a considerar essas áreas, porque não se sentem parte.</p>
              <p className="mt-4 max-w-[34rem] text-xl">E quem entra ganha menos: em cargos de nível superior, metade delas ganha até {formatMoney(womenPay.middle)}. Entre eles, a metade vai até {formatMoney(menPay.middle)}.</p>
              <p className="mt-5 text-base">Brasil, outubro de 2025 a setembro de 2026. Cálculo nosso com dados do IBGE. <a href="../perspectivas/" className="underline">Veja como foi feito</a>.</p>
            </div>
            <div aria-hidden="true" className="grid grid-cols-10 gap-2 sm:gap-3">
              {Array.from({ length: 100 }, (_, index) => (
                <span key={index} className={`aspect-square rounded-full border-2 border-rosa ${index < womenShare ? 'bg-rosa' : 'opacity-60'}`} />
              ))}
            </div>
          </div>
        </section>

        {YOUTUBE_ID && (
          <section className="bg-marinho px-5 py-16 sm:px-10" aria-label="Vídeo do STEMatch">
            <iframe
              className="mx-auto aspect-video w-full max-w-5xl"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
              title="Vídeo do STEMatch"
              allowFullScreen
            />
          </section>
        )}

        <Stories />

        <Block id="como-foi-feito" title="Como foi feito">
          <p>React e TypeScript na interface, Tailwind CSS no visual, Motion nas transições e Vite na construção. O mapa do mercado é calculado em Python com os microdados do IBGE.</p>
          {isAccountEnabled ? (
            <p>O site fica na HostGator. Contas e perfis ficam no Supabase, com regras de acesso no próprio banco: só vê outras pessoas quem também aceita aparecer.</p>
          ) : (
            <p>É um site estático, hospedado na HostGator. As respostas e o seu espaço ficam só no navegador de quem usa.</p>
          )}
          <p>Tudo funciona pelo teclado, e as animações respeitam a preferência por menos movimento.</p>
          <p className="text-base">Projeto individual para o hackathon <a href="https://www.instagram.com/tech.sisterss/" target="_blank" rel="noopener noreferrer" className="underline">Tech Sisters<span className="sr-only"> (abre em nova aba)</span></a>. Tema 03: plataforma de incentivo à entrada de mulheres em STEM.</p>
        </Block>
      </main>
      <Footer root="../" />
    </>,
);
