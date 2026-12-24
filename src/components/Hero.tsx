import { motion } from 'motion/react';
import { TIMELINE } from '../data/circles.ts';

const RADIUS = 38;
/** Cinco lugares no círculo: quatro ocupados e um esperando por ela. */
const SEAT_ANGLES = [-90, -18, 54, 198];
const YOUR_ANGLE = 126;

function seatPosition(angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    left: `${50 + RADIUS * Math.cos(radians)}%`,
    top: `${50 + RADIUS * Math.sin(radians)}%`,
  };
}

const popIn = { type: 'spring', stiffness: 260, damping: 18 } as const;

export function Hero() {
  return (
    <header className="overflow-hidden bg-voce">
      <nav aria-label="Principal" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-10">
        <span className="font-display text-2xl font-bold">STEMatch</span>
        <a href="./pitch/" className="link">Pitch do projeto</a>
      </nav>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-6 pb-16 sm:px-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_1fr] lg:pt-0">
        <div>
          <h1 className="text-[clamp(3.25rem,8.2vw,7.25rem)] leading-[0.92] font-extrabold">
            E se você já fizer parte?
          </h1>
          <p className="mt-7 max-w-[34rem] text-xl">
            Ciência, tecnologia, engenharia e matemática parecem distantes. Mas uma pioneira jogava
            cartas, outra juntava besouros. Responda a 8 cards e descubra com quem a sua rotina conversa.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#historias" className="button">Conhecer as quatro</a>
            <a href="#cards" className="link">Ir direto aos cards</a>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[40rem]">
          <svg viewBox="0 0 100 100" className="absolute inset-0" aria-hidden="true">
            <motion.circle
              cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--color-tinta)" strokeWidth="1.6"
              transform="rotate(144 50 50)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 0.9 }}
              transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
            />
          </svg>

          {TIMELINE.map((circle, index) => (
            <motion.img
              key={circle.id}
              src={circle.portrait}
              alt={circle.portraitAlt}
              width="640" height="640"
              className="absolute w-[27%] rounded-full border-[6px]"
              style={{ ...seatPosition(SEAT_ANGLES[index]), x: '-50%', y: '-50%', borderColor: circle.color }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...popIn, delay: 0.35 + index * 0.18 }}
            />
          ))}

          <motion.a
            href="#cards"
            className="absolute grid aspect-square w-[27%] place-items-center rounded-full border-[5px] border-dashed border-tinta bg-voce font-display text-[clamp(1.25rem,2.6vw,2.25rem)] font-bold"
            style={{ ...seatPosition(YOUR_ANGLE), x: '-50%', y: '-50%' }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.08 }}
            transition={{ ...popIn, delay: 1.2 }}
          >
            você?
          </motion.a>
        </div>
      </div>
    </header>
  );
}
