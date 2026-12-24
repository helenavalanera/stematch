import { motion } from 'motion/react';
import type { Ref } from 'react';
import { CARDS, type Answer, type CircleId } from '../data/cards.ts';
import { CIRCLES } from '../data/circles.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { WomenLikeYou } from './WomenLikeYou.tsx';

interface ResultProps {
  answers: Answer[];
  circleIds: CircleId[];
  headingRef: Ref<HTMLHeadingElement>;
  onRestart: () => void;
}

const nameList = new Intl.ListFormat('pt-BR', { type: 'conjunction' });

function headline(circleIds: CircleId[]) {
  if (circleIds.length === 0) return 'Nenhum card pareceu com você. E tudo bem.';
  if (circleIds.length === 4) return 'Você já tem assunto com as quatro.';
  return `Você já tem assunto com ${nameList.format(circleIds.map((id) => CIRCLES[id].firstName))}.`;
}

export function Result({ answers, circleIds, headingRef, onRestart }: ResultProps) {
  const circles = circleIds.map((id) => CIRCLES[id]);
  const connections = CARDS.filter(
    (card, index) => circleIds.includes(card.circleId) && answers[index] !== 'notyet',
  );

  return (
    <section
      id="resultado"
      className="overflow-hidden bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="text-[clamp(2.75rem,6.4vw,6rem)] font-extrabold">
            {headline(circleIds)}
          </h2>
          <p className="mt-6 max-w-[34rem] text-xl">
            {circles.length > 0
              ? `Sua rotina conversa com ${nameList.format(circles.map(({ area }) => area.toLowerCase()))}. Não é nota nem vocação: é um lugar para começar.`
              : 'Oito cards não resumem ninguém. Dê uma olhada nas comunidades abaixo e veja se alguma desperta curiosidade.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#comunidades" className="button button-light">Ver comunidades</a>
            {isAccountEnabled && <a href="./perfil/" className="link">Salvar meu círculo</a>}
            <button type="button" className="link" onClick={onRestart}>Refazer os cards</button>
          </div>
        </div>

        <div>
        <div className="flex items-center justify-center" aria-hidden="true">
          {circles.map((circle, index) => (
            <motion.img
              key={circle.id}
              src={circle.portrait}
              alt=""
              className="min-w-0 rounded-full border-[6px] border-rosa"
              style={{ width: circles.length === 1 ? 'min(50%, 17rem)' : `${88 / circles.length}%`, marginLeft: index ? '-7%' : 0 }}
              initial={{ x: -80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 120, damping: 16, delay: index * 0.08 }}
            />
          ))}
          <motion.div
            className="relative grid aspect-square shrink-0 place-items-center rounded-full bg-rosa font-display text-[clamp(1.5rem,3.4vw,3rem)] font-bold text-marinho"
            style={{ width: circles.length > 1 ? '30%' : 'min(42%, 14rem)', marginLeft: circles.length ? '-9%' : 0 }}
            initial={{ x: 120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.25 }}
          >
            você
          </motion.div>
        </div>
        <ul className="mx-auto mt-9 max-w-[32rem] space-y-4">
          {circles.map((circle) => (
            <li key={circle.id}>
              <p className="font-display text-xl leading-snug font-semibold">{circle.name} {circle.everyday}</p>
              {circles.length === 1 && <p className="mt-3">{circle.work}</p>}
            </li>
          ))}
        </ul>
        </div>
      </div>

      {circleIds.length > 0 && <WomenLikeYou answers={answers} circleIds={circleIds} />}

      {connections.length > 0 && (
        <div className="mx-auto mt-16 max-w-7xl sm:mt-24">
          <h3 className="text-3xl sm:text-4xl">O que aproximou vocês</h3>
          <ul className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {connections.map((card) => (
              <li key={card.statement}>
                <p className="font-display text-2xl leading-snug font-semibold">{card.statement}</p>
                <p className="mt-3 max-w-[36rem]">{card.bridge}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
