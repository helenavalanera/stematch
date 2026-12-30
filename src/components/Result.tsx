import { motion } from 'motion/react';
import type { Ref } from 'react';
import type { Answer, CircleId } from '../data/cards.ts';
import { CIRCLES } from '../data/circles.ts';
import { WOMEN } from '../data/women.ts';
import { findCircles } from '../lib/match.ts';
import { pickWomen } from '../lib/pickWomen.ts';
import { Affinity } from './Affinity.tsx';

interface ResultProps {
  answers: Answer[];
  circleId: CircleId | null;
  headingRef: Ref<HTMLHeadingElement>;
  onRestart: () => void;
}

const nameList = new Intl.ListFormat('pt-BR', { type: 'conjunction' });

export function Result({ answers, circleId, headingRef, onRestart }: ResultProps) {
  const circle = circleId && CIRCLES[circleId];
  // Uma das quatro principais e as duas primeiras do grupo que aparece logo abaixo.
  const names = circle ? [circle, ...pickWomen(WOMEN, circle.id, answers, { amount: 2 })].map(({ name }) => name) : [];
  const isTie = findCircles(answers).length > 1;

  return (
    <section id="resultado" className="overflow-hidden bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold">
            {circle ? `${isTie ? 'Você escolheu começar por' : 'Sua maior afinidade é com'} ${circle.area.toLowerCase()}.` : 'Nenhum card pareceu com você.'}
          </h2>
          <p className="mt-6 max-w-[34rem] text-xl">
            {circle
              ? `Você se parece com ${nameList.format(names)}. Use como ponto de partida: as outras áreas continuam abertas.`
              : 'São só doze situações. Dê uma olhada nas carreiras e veja se alguma desperta curiosidade.'}
          </p>
          {circle && <Affinity answers={answers} />}
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={circle ? '#parecidas' : '#comunidades'} className="button button-light">{circle ? 'Conhecer mulheres da área' : 'Ver comunidades'}</a>
            <a href={`./carreiras/${circle ? `#${circle.id}` : ''}`} className="link">{circle ? 'Ver trabalhos da minha área' : 'Ver as carreiras'}</a>
            <button type="button" className="link" onClick={onRestart}>Refazer os cards</button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-center" aria-hidden="true">
            {circle && (
              <motion.img
                src={circle.portrait}
                alt=""
                className="w-[min(50%,17rem)] rounded-full border-[6px] border-rosa"
                initial={{ x: -80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              />
            )}
            <motion.div
              className={`relative grid aspect-square w-[min(42%,14rem)] shrink-0 place-items-center rounded-full bg-rosa font-display text-[clamp(1.5rem,3.4vw,3rem)] font-bold text-marinho ${circle ? '-ml-[9%]' : ''}`}
              initial={{ x: 120, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.25 }}
            >
              você
            </motion.div>
          </div>
          {circle && (
            <div className="mx-auto mt-9 max-w-[32rem]">
              <p className="font-display text-xl leading-snug font-semibold">{circle.name} {circle.everyday}</p>
              <p className="mt-3">{circle.work}</p>
              <p className="mt-3 text-sm">Imagem: {circle.photoCredit}.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
