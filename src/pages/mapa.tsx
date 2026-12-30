import { useRef, useState } from 'react';
import { BrazilMap, StateSelect } from '../components/BrazilMap.tsx';
import { CommunityLogo } from '../components/CommunityLogo.tsx';
import { EventCalendar } from '../components/EventCalendar.tsx';
import { ExternalLink } from '../components/ExternalLink.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { INITIATIVES, INITIATIVE_KINDS, ONLINE, STATES, type State } from '../data/initiatives.ts';
import { MAP_NETWORKS, logoOf } from '../data/logos.ts';
import { NETWORKS } from '../data/networks.ts';
import { renderPage } from '../lib/renderPage.tsx';

/** A data confirmada abre a seção; as outras vêm embaixo. */
const highlight = ONLINE.find(({ date }) => date)!;
const others = ONLINE.filter((item) => item !== highlight);

const countText = (amount: number) => (amount === 1 ? '1 iniciativa' : `${amount} iniciativas`);

function InitiativeMap() {
  const [selected, setSelected] = useState<State>('SP');
  const [logos, setLogos] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);

  const inState = (uf: State) => INITIATIVES.filter((item) => item.uf === uf && (logos.length === 0 || logos.includes(logoOf(item) ?? '')));
  const found = inState(selected);

  const selectState = (uf: State) => {
    setSelected(uf);
    list.current?.scrollTo(0, 0);
  };

  const toggle = (logo: string) => setLogos(logos.includes(logo) ? logos.filter((other) => other !== logo) : [...logos, logo]);

  return (
    <>
      <PageHeader title="Tem gente perto de você">
        <p className="mt-6 max-w-[36rem] text-xl">Toque no seu estado e veja quem já se reúne por perto. Mais abaixo, tem um calendário de eventos e o que dá para fazer de casa.</p>
      </PageHeader>
      <main>
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-16">
          <div role="group" aria-label="Filtrar por rede" className="flex flex-wrap items-center gap-2.5">
            <p className="mr-2 font-semibold">Redes no mapa</p>
            {MAP_NETWORKS.map(({ name, logo }) => (
              <button
                key={name}
                type="button"
                aria-pressed={logos.includes(logo)}
                onClick={() => toggle(logo)}
                className="flex min-h-12 items-center gap-2.5 rounded-full border-2 border-marinho bg-white py-1 pr-5 pl-1.5 font-display text-lg font-semibold aria-pressed:bg-marinho aria-pressed:text-white"
              >
                <img src={logo} alt="" width="36" height="36" className="size-9 rounded-full bg-white" />
                {name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid items-start gap-x-12 gap-y-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <BrazilMap
                selected={selected}
                onSelect={selectState}
                label="Mapa do Brasil com as iniciativas. Use a lista desta página para escolher o estado."
                colorOf={(uf) => (uf === selected ? 'var(--color-marinho)' : inState(uf).length > 0 ? 'var(--color-rosa)' : 'white')}
                hintOf={(uf) => countText(inState(uf).length)}
                pinOf={(uf) => inState(uf).map(logoOf).find(Boolean)}
                border="var(--color-marinho)"
              />
              <p className="mt-4 text-base">Toque em um estado. O logo é de uma das redes que atuam ali e pertence a ela.</p>
            </div>

            <div className="panel">
              <StateSelect selected={selected} onSelect={selectState} />
              <div role="status" className="mt-5 flex flex-wrap items-baseline justify-between gap-x-5">
                <h2 className="text-4xl">{STATES[selected]}</h2>
                <p>{countText(found.length)}</p>
              </div>
              {/* A lista rola aqui dentro, para o mapa continuar à vista. */}
              <div ref={list} tabIndex={0} role="region" aria-label={`Iniciativas em ${STATES[selected]}`} className="mt-4 max-h-[29rem] overflow-y-auto border-y-2 border-marinho pr-3">
                {found.length === 0 && <p className="py-5">Nenhum grupo dessa rede aqui. Tire o filtro ou escolha outro estado.</p>}
                <ul className="divide-y divide-marinho/25">
                  {found.map((item) => (
                    <li key={item.name} className="flex gap-4 py-5">
                      <CommunityLogo community={item} />
                      <div>
                        <h3 className="text-2xl">{item.name}</h3>
                        <p className="text-base">{INITIATIVE_KINDS[item.kind]}</p>
                        <p className="mt-1">{item.description}</p>
                        <ExternalLink href={item.url} className="button button-small mt-3">{`Conhecer ${item.name}`}</ExternalLink>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-base">Conferido em 28 de dezembro de 2026. Grupos são voluntários: escreva antes de ir.{' '}
                <a className="underline" href="https://github.com/helenavalanera/stematch/issues">Indique uma iniciativa</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-14 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-[clamp(2.25rem,5vw,4rem)]">Eventos para pôr na agenda</h2>
            <p className="mt-4 max-w-[36rem]">Passe os meses para ver prazos de inscrição e eventos. Quando a data de 2027 ainda não saiu, mostramos a da última edição.</p>
            <EventCalendar />
          </div>
        </section>

        <section className="bg-marinho px-5 py-14 text-white sm:px-10 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-[clamp(2.25rem,5vw,4rem)]">Sem sair de casa e de graça</h2>
            <p className="mt-4 max-w-[36rem]">Não achou um grupo na sua cidade? Estes você acompanha pela internet.</p>
            <article className="mt-10 grid items-end gap-x-12 gap-y-6 rounded-3xl bg-rosa p-7 text-marinho sm:p-10 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-none font-extrabold">{highlight.date}</p>
                <h3 className="mt-4 text-3xl">{highlight.name}</h3>
                <p className="mt-2 max-w-[40rem]">{highlight.description}</p>
                <p className="mt-2 text-base italic">{highlight.note}</p>
              </div>
              <ExternalLink href={highlight.url} className="button">Abrir a página da Fiocruz</ExternalLink>
            </article>
            <ul className="mt-5 grid gap-5 text-marinho sm:grid-cols-2">
              {others.map((item) => (
                <li key={item.name} className="panel flex flex-col items-start">
                  <div className="flex items-center gap-4">
                    <CommunityLogo community={item} />
                    <div>
                      <p className="text-base font-semibold">{item.audience}</p>
                      <h3 className="text-2xl">{item.name}</h3>
                    </div>
                  </div>
                  <p className="mt-4">{item.description}</p>
                  <p className="mt-2 mb-5 font-semibold">{item.note}</p>
                  <ExternalLink href={item.url} className="button button-small mt-auto">{`Abrir ${item.name}`}</ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <h2 className="text-[clamp(2.25rem,5vw,4rem)]">Redes de outros países</h2>
          <p className="mt-4 max-w-[36rem]">Os sites estão em inglês. Algumas atendem só o próprio país: veja antes se aceitam participantes do Brasil.</p>
          <div className="mt-8 border-b-2 border-marinho">
            {Object.entries(NETWORKS).map(([area, networks]) => (
              <details key={area} className="border-t-2 border-marinho py-4">
                <summary className="cursor-pointer text-2xl font-semibold">{`${area} (${networks.length})`}</summary>
                <ul className="mt-3 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
                  {networks.map(([name, url]) => (
                    <li key={name}><ExternalLink href={url}>{name}</ExternalLink></li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
        <JoinInvite title="Descubra quais grupos combinam com você">Escolha a sua área e o seu estado e veja só os grupos e eventos que servem para você.</JoinInvite>
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<InitiativeMap />);
