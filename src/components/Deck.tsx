import { AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ANSWERS, CARDS, TIEBREAK, type Answer, type CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { AnswerRing, ARC_WIDTH } from './AnswerRing.tsx';
import { SwipeCard } from './SwipeCard.tsx';

interface DeckProps {
  answers: Answer[];
  /** Círculos empatados, à espera da escolha dela. */
  tiedCircles: CircleId[];
  onChoose: (id: CircleId) => void;
  onAnswer: (answer: Answer) => void;
  onUndo: () => void;
  onSeeResult: () => void;
}

export function Deck({ answers, tiedCircles, onChoose, onAnswer, onUndo, onSeeResult }: DeckProps) {
  const [lastAnswer, setLastAnswer] = useState<Answer>('yes');
  const index = answers.length;
  const card = CARDS[index];
  const isTied = !card && tiedCircles.length > 1;

  const answer = (value: Answer) => {
    setLastAnswer(value);
    onAnswer(value);
  };

  return (
    <section id="cards" className="overflow-hidden bg-rosa">
      <nav aria-label="Principal" className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 sm:px-10 sm:py-4">
        <span className="font-display text-2xl font-bold">STEMatch</span>
        <div className="flex gap-x-7 text-base">
          <a href="#comunidades" className="link hidden md:flex">Comunidades</a>
          <a href="./carreiras/" className="link hidden sm:flex">Carreiras</a>
          <a href="./mapa/" className="link">Mapa</a>
          <a href="./dicionario/" className={isAccountEnabled ? 'link hidden sm:flex' : 'link'}>Dicionário</a>
          <a href="./mulheres/" className="link hidden md:flex">Mulheres</a>
          <a href="./pitch/" className="link hidden sm:flex">Pitch</a>
          {isAccountEnabled && <a href="./perfil/" className="link">Meu perfil</a>}
        </div>
      </nav>

      <div className="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-5 px-5 pb-6 sm:px-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.05fr] lg:pb-8">
        <div className="text-center lg:text-left">
          <h1 className="text-[clamp(2.25rem,6.6vw,6.25rem)] leading-[0.95] font-extrabold">E se você já fizer parte?</h1>
          <p className="mx-auto mt-3 max-w-[32rem] lg:mx-0 lg:mt-7 lg:text-xl">
            Exatas, biológicas, computação ou engenharia? Um quiz de 12 cards sobre o que você já fez mostra por onde começar.
          </p>
          <div className="mt-9 hidden items-center gap-5 lg:flex">
            <div className="flex">
              {TIMELINE.map((circle) => (
                <img key={circle.id} src={circle.portrait} alt="" className="-mr-3 size-16 rounded-full border-4 border-rosa" />
              ))}
            </div>
            <p className="ml-3 max-w-[16rem]">Ada, Bertha, Enedina e Katherine também tinham uma rotina.</p>
          </div>
        </div>

        <div>
          <div className="relative mx-auto aspect-square w-[min(100%,34rem,max(15.5rem,42svh))] lg:w-[min(100%,34rem,60svh)]">
            <AnswerRing answers={answers} />
            <div className="absolute inset-[7.5%]">
              <AnimatePresence custom={lastAnswer} initial={false}>
                {card && (
                  <SwipeCard key={index} card={card} index={index} lastAnswer={lastAnswer} onAnswer={answer} />
                )}
              </AnimatePresence>
              {isTied && (
                <h2 id="desempate" className="absolute inset-0 grid place-content-center px-[14%] text-center text-[clamp(1.5rem,6vw,2.5rem)]">
                  Deu empate. O que você faria primeiro?
                </h2>
              )}
              {!card && !isTied && (
                <div className="absolute inset-0 grid place-content-center justify-items-center gap-6 text-center">
                  <p className="max-w-[10ch] font-display text-[clamp(1.75rem,6vw,2.75rem)] leading-tight font-bold">
                    Seu círculo está completo
                  </p>
                  <button type="button" className="button" autoFocus onClick={onSeeResult}>Ver resultado</button>
                </div>
              )}
            </div>
          </div>

          {/* O card que sai continua na tela durante a animação; aqui o leitor de tela ouve só o atual. */}
          <p className="sr-only" aria-live="polite">
            {card ? `Card ${index + 1} de ${CARDS.length}: ${card.statement}` : isTied ? 'Deu empate. Escolha o que você faria primeiro.' : 'Seu círculo está completo.'}
          </p>

          {card && (
            <div role="group" aria-label="Sua resposta" className="mx-auto mt-5 grid max-w-[30rem] grid-cols-2 gap-2.5">
              {ANSWERS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  className="button min-h-13 gap-3 px-3 text-lg whitespace-nowrap"
                  onClick={() => answer(id)}
                >
                  <span aria-hidden="true" className="w-5 shrink-0 rounded-full bg-rosa" style={{ height: ARC_WIDTH[id] * 2.2 }} />
                  {label}
                </button>
              ))}
            </div>
          )}

          {isTied && (
            <div role="group" aria-labelledby="desempate" className="mx-auto mt-5 grid max-w-[42rem] gap-2.5 sm:grid-cols-2">
              {tiedCircles.map((id) => (
                <button key={id} type="button" className="button py-2 text-lg leading-tight" onClick={() => onChoose(id)}>{TIEBREAK[id]}</button>
              ))}
            </div>
          )}

          <div className="mt-1 flex h-11 items-center justify-center text-base">
            {index > 0 ? (
              <button type="button" className="link" onClick={onUndo}>Voltar um card</button>
            ) : (
              <p>Arraste ou toque. Não há resposta certa.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
