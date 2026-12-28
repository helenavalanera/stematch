import { useState } from 'react';
import { BrazilMap, StateSelect } from '../components/BrazilMap.tsx';
import { ExternalLink } from '../components/ExternalLink.tsx';
import { Explore } from '../components/Explore.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { INITIATIVES, INITIATIVE_KINDS, ONLINE, STATES, type State } from '../data/initiatives.ts';
import { renderPage } from '../lib/renderPage.tsx';

const inState = (uf: State) => INITIATIVES.filter((item) => item.uf === uf);

const countText = (uf: State) => {
  const amount = inState(uf).length;
  return amount === 1 ? '1 iniciativa' : `${amount} iniciativas`;
};

function InitiativeMap() {
  const [selected, setSelected] = useState<State>('SP');
  const found = inState(selected);

  return (
    <>
      <PageHeader title="Tem gente perto de você">
        <p className="mt-6 max-w-[36rem] text-xl">Use esta página para não começar sozinha: toque no seu estado e veja grupos, clubes de ciências e projetos de universidades. Mais abaixo, o que é gratuito e on-line.</p>
      </PageHeader>
      <main>
        <section className="mx-auto grid max-w-7xl items-start gap-x-16 gap-y-10 px-5 py-14 sm:px-10 sm:py-20 lg:grid-cols-2">
          <div>
            <BrazilMap
              selected={selected}
              onSelect={setSelected}
              label="Mapa do Brasil com as iniciativas. Use a lista desta página para escolher o estado."
              colorOf={(uf) => (uf === selected ? 'var(--color-marinho)' : inState(uf).length > 0 ? 'var(--color-rosa)' : 'white')}
              hintOf={countText}
              border="var(--color-marinho)"
            />
            <p className="mt-5 text-base">Toque em um estado. Em rosa, onde já encontramos iniciativas. Em branco, onde ainda não.</p>
          </div>

          <div>
            <StateSelect selected={selected} onSelect={setSelected} />
            <div role="status" className="mt-8">
              <h2 className="text-[clamp(2.25rem,5vw,4rem)] leading-none">{STATES[selected]}</h2>
              <p className="sr-only">{countText(selected)}</p>
            </div>
            {found.length === 0 && (
              <p className="mt-5 max-w-[34rem]">
                Ainda não encontramos uma iniciativa aqui. As opções on-line abaixo valem para qualquer lugar. Conhece alguma?{' '}
                <a className="underline" href="https://github.com/helenavalanera/stematch/issues">Indique para o mapa</a>.
              </p>
            )}
            <ul className="mt-6 border-b-2 border-marinho">
              {found.map((item) => (
                <li key={item.name} className="border-t-2 border-marinho py-5">
                  <p className="text-base">{INITIATIVE_KINDS[item.kind]}</p>
                  <h3 className="text-2xl">{item.name}</h3>
                  <p className="mt-1">{item.description}</p>
                  <ExternalLink href={item.url}>{`Conhecer ${item.name}`}</ExternalLink>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base">Conferido em 28 de dezembro de 2026. Grupos são voluntários: escreva antes de ir.</p>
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
        <JoinInvite>Com o cadastro, você também conhece mulheres da sua área que vivem o mesmo momento.</JoinInvite>
        <Explore current="mapa/" />
      </main>
      <Footer root="../" />
    </>
  );
}

renderPage(<InitiativeMap />);
