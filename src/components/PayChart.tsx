import { PAY_LEVELS, PAY_SCALE, type PayRange } from '../data/market.ts';
import { formatMoney } from '../lib/money.ts';

const TICKS = [...PAY_LEVELS.map(({ from }) => from), PAY_SCALE];
const position = (value: number) => `${(100 * value) / PAY_SCALE}%`;

// Cada nível ocupa o mesmo trecho da régua em todos os gráficos: a mesma cor é sempre o mesmo salário.
const LEVELS = `linear-gradient(to right, ${PAY_LEVELS.map(({ from, color }, index) => `${color} ${position(from)} ${position(PAY_LEVELS[index + 1]?.from ?? PAY_SCALE)}`).join(', ')})`;

/** Faixa salarial das mulheres. A régua é a mesma em todos os gráficos, e o traço branco marca a mediana. */
export function PayChart({ pay }: { pay: PayRange }) {
  return (
    <div>
      <p className="font-display text-2xl leading-tight font-bold">Uma em cada quatro ganha {formatMoney(pay.high)} ou mais</p>
      <p className="mt-2">Metade ganha a partir de <strong>{formatMoney(pay.middle)}</strong>. A faixa começa em {formatMoney(pay.low)}.</p>
      <div aria-hidden="true" className="mr-5 mt-4">
        <div className="relative h-9">
          {/* As cores cobrem a régua inteira, e o recorte deixa ver só a faixa dela. */}
          <span className="absolute inset-0" style={{ background: LEVELS, clipPath: `inset(0 ${100 - (100 * pay.high) / PAY_SCALE}% 0 ${position(pay.low)} round 8px)` }} />
          <span className="absolute inset-y-0 rounded-lg border-2 border-marinho" style={{ left: position(pay.low), width: position(pay.high - pay.low) }} />
          <span className="absolute -inset-y-1 w-2 -translate-x-1/2 rounded-full border-2 border-marinho bg-white" style={{ left: position(pay.middle) }} />
        </div>
        <div className="relative mt-2 h-7 border-t-2 border-marinho/30 text-sm">
          {TICKS.map((tick) => (
            <span key={tick} className={`absolute top-1 whitespace-nowrap ${tick > 0 ? '-translate-x-1/2' : ''}`} style={{ left: position(tick) }}>{tick / 1000}{tick > 0 && ' mil'}</span>
          ))}
        </div>
        <p className="mt-1 text-base">Quanto mais escura a cor, maior o salário. O traço branco é a mediana.</p>
      </div>
    </div>
  );
}
