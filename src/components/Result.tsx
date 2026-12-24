import { motion } from 'motion/react';
import type { Ref } from 'react';
import type { Answer, CircleId } from '../data/cards.ts';
import { CIRCLES } from '../data/circles.ts';
import { WOMEN } from '../data/women.ts';
import { isAccountEnabled } from '../lib/config.ts';
import { pickWomen } from '../lib/pickWomen.ts';

interface ResultProps {
  answers: Answer[];
  circleIds: CircleId[];
  headingRef: Ref<HTMLHeadingElement>;
  onRestart: () => void;
}

const nameList = new Intl.ListFormat('pt-BR', { type: 'conjunction' });

export function Result({ answers, circleIds, headingRef, onRestart }: ResultProps) {
  const circles = circleIds.map((id) => CIRCLES[id]);
  // Uma das quatro principais e as duas primeiras do grupo que aparece logo abaixo.
  const names = [...circles.slice(0, 1), ...pickWomen(WOMEN, answers).slice(0, 2)].map(({ name }) => name);

  return (
    <section
      id="resultado"
      className="overflow-hidden bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold">
            {names.length > 0 ? `Você se parece com ${nameList.format(names)}.` : 'Nenhum card pareceu com você. E tudo bem.'}
          </h2>
          <p className="mt-6 max-w-[34rem] text-xl">
            {circles.length > 0
              ? `Sua rotina conversa com ${nameList.format(circles.map(({ area }) => area.toLowerCase()))}. ${nameList.format(circles.map(({ firstName }) => firstName))} ${circles.length === 1 ? 'abriu' : 'abriram'} esse caminho, e muitas outras seguem nele hoje.`
              : 'Oito cards não resumem ninguém. Dê uma olhada nas comunidades abaixo e veja se alguma desperta curiosidade.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            {circles.length > 0
              ? <a href="#parecidas" className="button button-light">Conhecer mais delas</a>
              : <a href="#comunidades" className="button button-light">Ver comunidades</a>}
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
    </section>
  );
}
