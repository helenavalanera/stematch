import type { ReactNode } from 'react';
import { Footer } from '../components/Footer.tsx';
import { Logo } from '../components/Logo.tsx';
import { SiteNav } from '../components/SiteNav.tsx';
import { Stories } from '../components/Stories.tsx';
import { MARKET } from '../data/market.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { formatMoney } from '../lib/money.ts';
import { renderPage } from '../lib/renderPage.tsx';
import { hasStoredSession } from '../lib/session.ts';

/** Código do vídeo no YouTube (o trecho depois de "v="). Vazio, a seção não aparece. */
const YOUTUBE_ID = '';

const { womenShare, womenPay, menPay } = MARKET.brazil;

const JOURNEY = [
  { title: '12 cenas do dia a dia', text: 'Comparar gastos, pesquisar por horas, consertar algo em casa. Para cada card, só duas respostas: "Já fiz" e "Não fiz".' },
  { title: 'O nome técnico do que você já faz', text: 'O resultado mostra quanto disso é computação, biológicas, engenharia ou exatas, e apresenta mulheres que trabalham na área.' },
  { title: 'Vaga, prazo e gente da área', text: `Dali, dá para se candidatar a uma vaga${isAccountEnabled ? ', conversar com quem está no mesmo momento' : ''} e achar um grupo no seu estado.` },
  { title: 'Salário na mesa antes da escolha', text: 'Um mapa mostra onde há trabalho e quanto ganham as mulheres em cada área, com dados do IBGE.' },
];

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

function Pitch() {
  return (
    <>
      <header className="bg-rosa px-5 pt-3 pb-12 sm:px-10 sm:pb-16">
        <SiteNav root="./" />
        <div className="mx-auto flex max-w-7xl flex-col justify-center gap-y-10 pt-10 lg:min-h-[calc(100svh-9rem)] lg:pt-0">
          <h1 className="text-[clamp(3.25rem,15vw,12rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">STEMatch</h1>
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2">
            <p className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-tight font-semibold">E se você já fizer parte?</p>
            <div>
              <p className="max-w-[34rem] text-xl">A porta de entrada para mulheres que ainda não se veem em ciência, tecnologia, engenharia e matemática.</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
                <a href="./descobrir/" className="button">Descobrir minha área</a>
                <a href="#problema" className="link">Ver o pitch</a>
              </div>
              <p className="mt-3 text-base font-semibold">12 cards, sem cadastro e sem nota. Não é teste vocacional.</p>
            </div>
          </div>
        </div>
      </header>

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

        <section id="problema" className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-10 lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">De cada 100 pessoas em STEM, {womenShare} são mulheres</h2>
              <p className="mt-6 max-w-[34rem] text-xl">STEM parece um lugar distante, feito só de programadores, gênios da matemática e cientistas. Muitas mulheres nem chegam a considerar essas áreas, porque não se sentem parte.</p>
              <p className="mt-4 max-w-[34rem] text-xl">E quem entra ainda encontra distância: em cargos de nível superior, metade delas ganha até {formatMoney(womenPay.middle)}. Entre eles, a metade vai até {formatMoney(menPay.middle)}.</p>
              <p className="mt-5 text-base">Brasil, outubro de 2025 a setembro de 2026. Cálculo nosso com dados do IBGE. <a href="./perspectivas/" className="underline">Veja como foi feito</a>.</p>
            </div>
            <div aria-hidden="true" className="grid grid-cols-10 gap-2 sm:gap-3">
              {Array.from({ length: 100 }, (_, index) => (
                <span key={index} className={`aspect-square rounded-full border-2 border-rosa ${index < womenShare ? 'bg-rosa' : 'opacity-60'}`} />
              ))}
            </div>
          </div>
        </section>

        <Block title="A virada">
          <p>Eu cursava engenharia e ainda não sabia se STEM era para mim.</p>
          <p>Pesquisando, entendi que já praticava isso antes da faculdade, por exemplo mexendo com planilhas.</p>
          <p>O STEMatch nasceu dessa descoberta: a pergunta não é se você leva jeito, e sim se você já faz parte.</p>
          <p className="text-base">Helena de Oliveira Valanera, criadora do STEMatch</p>
        </Block>

        <section className="bg-white px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="max-w-[16ch] text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold">Da planilha de casa à vaga aberta</h2>
            <ol className="mt-12 grid gap-x-16 md:grid-cols-2">
              {JOURNEY.map(({ title, text }, index) => (
                <li key={title} className="grid grid-cols-[3.5rem_1fr] border-t-2 border-marinho py-8">
                  <span aria-hidden="true" className="font-display text-4xl leading-none font-extrabold">{index + 1}</span>
                  <div>
                    <h3 className="text-3xl sm:text-4xl">{title}</h3>
                    <p className="mt-3 max-w-[30rem] text-xl">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[42rem]">Não é teste vocacional: não há nota e, se houver empate, quem escolhe é você.</p>
            <a href="./descobrir/" className="button mt-8">Descobrir minha área</a>
          </div>
        </section>

        <Stories />

        <Block id="como-foi-feito" title="Como foi feito">
          <p>React e TypeScript na interface, Tailwind CSS no visual, Motion nas transições e Vite na construção. O mapa do mercado é calculado em Python com os microdados do IBGE.</p>
          {isAccountEnabled ? (
            <p>O site fica na HostGator. Contas e perfis ficam no Supabase, com regras de acesso no próprio banco: só vê outras pessoas quem também aceita aparecer.</p>
          ) : (
            <p>É um site estático, hospedado na HostGator. As respostas ficam só no navegador de quem usa.</p>
          )}
          <p>Tudo funciona pelo teclado, e as animações respeitam a preferência por menos movimento.</p>
          <p className="text-base">Projeto individual para o hackathon Tech Sisters. Tema 03: plataforma de incentivo à entrada de mulheres em STEM.</p>
        </Block>

        <section className="bg-marinho px-5 py-20 text-center text-white sm:px-10 sm:py-28">
          <Logo className="mx-auto w-full max-w-[20rem] text-rosa" />
          <h2 className="mx-auto mt-6 max-w-[14ch] text-[clamp(2.5rem,7vw,6rem)] font-extrabold">Falta a sua peça</h2>
          <p className="mx-auto mt-5 max-w-[32rem] text-xl">Responda a 12 cards sobre o que você já fez. Sem cadastro.</p>
          <a href="./descobrir/" className="button button-light mt-9">Descobrir minha área</a>
        </section>
      </main>
      <Footer root="./" />
    </>
  );
}

// Quem já entrou vai direto para a área dela. "?sobre" e os links com âncora continuam abrindo o pitch.
const wantsPitch = new URLSearchParams(location.search).has('sobre') || location.hash !== '';

if (hasStoredSession() && !wantsPitch) location.replace('./perfil/');
else renderPage(<Pitch />);
