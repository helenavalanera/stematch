import { useState } from 'react';
import { BrazilMap, StateSelect } from '../components/BrazilMap.tsx';
import { ExternalLink } from '../components/ExternalLink.tsx';
import { Explore } from '../components/Explore.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { EVENTS, INITIATIVES, INITIATIVE_KINDS, ONLINE, STATES, type State } from '../data/initiatives.ts';
import { NETWORKS } from '../data/networks.ts';
import { renderPage } from '../lib/renderPage.tsx';

/** Quantas iniciativas aparecem antes do botão "Ver todas". */
const FIRST = 6;

const inState = (uf: State) => INITIATIVES.filter((item) => item.uf === uf);

const countText = (uf: State) => {
  const amount = inState(uf).length;
  return amount === 1 ? '1 iniciativa' : `${amount} iniciativas`;
};

function InitiativeMap() {
  const [selected, setSelected] = useState<State>('SP');
  const [showAll, setShowAll] = useState(false);
  const found = inState(selected);

  const selectState = (uf: State) => {
    setSelected(uf);
    setShowAll(false);
  };

  return (
    <>
      <PageHeader title="Tem gente perto de você">
        <p className="mt-6 max-w-[36rem] text-xl">Use esta página para não começar sozinha: toque no seu estado e veja grupos, clubes de ciências e projetos. Mais abaixo, o que é gratuito e on-line, os eventos do ano e as redes de outros países.</p>
      </PageHeader>
      <main>
        <section className="mx-auto grid max-w-7xl items-start gap-x-16 gap-y-10 px-5 py-14 sm:px-10 sm:py-20 lg:grid-cols-2">
          <div>
            <BrazilMap
              selected={selected}
              onSelect={selectState}
              label="Mapa do Brasil com as iniciativas. Use a lista desta página para escolher o estado."
              colorOf={(uf) => (uf === selected ? 'var(--color-marinho)' : 'var(--color-rosa)')}
              hintOf={countText}
              border="var(--color-marinho)"
            />
            <p className="mt-5 text-base">Toque em um estado. Já encontramos iniciativas em todos, mas em alguns só uma.</p>
          </div>

          <div>
            <StateSelect selected={selected} onSelect={selectState} />
            <div role="status" className="mt-8">
              <h2 className="text-[clamp(2.25rem,5vw,4rem)] leading-none">{STATES[selected]}</h2>
              <p className="mt-2 text-xl">{countText(selected)}</p>
            </div>
            <ul className="mt-6 border-b-2 border-marinho">
              {(showAll ? found : found.slice(0, FIRST)).map((item) => (
                <li key={item.name} className="border-t-2 border-marinho py-5">
                  <p className="text-base">{INITIATIVE_KINDS[item.kind]}</p>
                  <h3 className="text-2xl">{item.name}</h3>
                  <p className="mt-1">{item.description}</p>
                  <ExternalLink href={item.url}>{`Conhecer ${item.name}`}</ExternalLink>
                </li>
              ))}
            </ul>
            {found.length > FIRST && (
              <button type="button" className="button mt-6" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>{showAll ? 'Mostrar menos' : `Ver todas as ${found.length}`}</button>
            )}
            <p className="mt-4 text-base">Conferido em 28 de dezembro de 2026. Grupos são voluntários: escreva antes de ir.{' '}
              <a className="underline" href="https://github.com/helenavalanera/stematch/issues">Indique uma iniciativa</a>.
            </p>
          </div>
        </section>

        <section className="bg-marinho px-5 py-14 text-white sm:px-10 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-[clamp(2.25rem,5vw,4rem)]">De qualquer lugar e de graça</h2>
            <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {ONLINE.map((item) => (
                <li key={item.name}>
                  <p className="font-semibold text-rosa">{item.audience}</p>
                  <h3 className="mt-1 text-2xl">{item.name}</h3>
                  <p className="mt-2">{item.description}</p>
                  <p className="mt-2 font-semibold">{item.when}</p>
                  <ExternalLink href={item.url}>{`Abrir ${item.name}`}</ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <h2 className="text-[clamp(2.25rem,5vw,4rem)]">Eventos para pôr na agenda</h2>
          <p className="mt-4 max-w-[36rem]">Use as datas de 2026 para saber a época. Confirme no site antes de se programar.</p>
          <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS.map((event) => (
              <li key={event.name}>
                <h3 className="text-2xl">{event.name}</h3>
                <p className="mt-2">{event.description}</p>
                <p className="mt-2 font-semibold">{event.when}</p>
                <ExternalLink href={event.url}>{`Abrir ${event.name}`}</ExternalLink>
              </li>
            ))}
          </ul>

          <h2 className="mt-20 text-[clamp(2.25rem,5vw,4rem)]">Redes de outros países</h2>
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
        <JoinInvite>Com o cadastro, você também conhece mulheres da sua área que vivem o mesmo momento.</JoinInvite>
        <Explore current="mapa/" />
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<InitiativeMap />);
