import { motion, useMotionTemplate, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { TIMELINE, type Circle } from '../data/circles.ts';
import { useMediaQuery } from '../lib/useMediaQuery.ts';

/** As quatro histórias e, por último, o convite "E você?". */
const PANEL_COUNT = TIMELINE.length + 1;
const STEPS = PANEL_COUNT - 1;

/** O efeito só entra com altura suficiente e sem preferência por menos movimento. */
const CAN_PIN = '(min-height: 540px) and (prefers-reduced-motion: no-preference)';

export function Timeline() {
  const isPinned = useMediaQuery(CAN_PIN);
  return (
    <section id="historias" aria-label="Quatro histórias">
      {isPinned ? <PinnedPanels /> : <StackedPanels />}
    </section>
  );
}

function StackedPanels() {
  return (
    <>
      {TIMELINE.map((circle) => (
        <div key={circle.id} className="py-14" style={{ background: circle.color }}>
          <Story circle={circle} />
        </div>
      ))}
      <div className="bg-voce py-20">
        <Question />
      </div>
    </>
  );
}

function PinnedPanels() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <div ref={ref} style={{ height: `${100 + STEPS * 90}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {TIMELINE.map((circle, index) => (
          <Iris key={circle.id} index={index} progress={scrollYProgress} color={circle.color}>
            <Story circle={circle} />
          </Iris>
        ))}
        <Iris index={STEPS} progress={scrollYProgress} color="var(--color-voce)">
          <Question />
        </Iris>
        <a href="#cards" className="button button-light absolute bottom-5 left-1/2 min-h-11 -translate-x-1/2 py-1 text-base whitespace-nowrap">
          Ir para os cards
        </a>
      </div>
    </div>
  );
}

interface IrisProps {
  index: number;
  progress: MotionValue<number>;
  color: string;
  children: ReactNode;
}

/** Cada painel se abre em círculo a partir do retrato anterior, conforme a rolagem. */
function Iris({ index, progress, color, children }: IrisProps) {
  const radius = useTransform(progress, [(index - 0.55) / STEPS, index / STEPS], [0, 150]);
  const clipPath = useMotionTemplate`circle(${radius}% at var(--iris-x) var(--iris-y))`;

  return (
    <motion.div
      className="absolute inset-0 grid items-center pb-16 lg:pb-0 [--iris-x:50%] [--iris-y:24%] lg:[--iris-x:73%] lg:[--iris-y:50%]"
      style={{ background: color, clipPath: index === 0 ? undefined : clipPath }}
    >
      {children}
    </motion.div>
  );
}

function Story({ circle }: { circle: Circle }) {
  return (
    <article className="mx-auto grid w-full max-w-7xl items-center gap-5 px-5 text-white sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <img
        src={circle.portrait}
        alt={circle.portraitAlt}
        width="640" height="640" loading="lazy"
        className="mx-auto w-[min(56vw,27svh)] rounded-full border-[6px] border-white lg:order-2 lg:w-full lg:max-w-[min(32rem,68svh)] lg:border-[10px]"
      />
      <div>
        <h2 className="text-[clamp(2rem,5.4vw,5rem)]">{circle.everyday}</h2>
        <p className="mt-4 max-w-[36rem] text-base lg:mt-7 lg:text-xl">{circle.work}</p>
        <p className="mt-4 font-display text-xl font-semibold lg:mt-8 lg:text-2xl">
          {circle.name}
          <span className="block text-lg font-normal">
            {circle.years}, {circle.place}
          </span>
        </p>
      </div>
    </article>
  );
}

function Question() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 text-center sm:px-10">
      <h2 className="text-[clamp(5rem,21vw,19rem)] leading-[0.85] font-extrabold">E você?</h2>
      <p className="mx-auto mt-8 max-w-[32rem] text-xl">
        Antes dos grandes feitos, havia uma rotina. A sua também conta.
      </p>
    </div>
  );
}
