import { PAY_SCALE, type PayRange } from '../data/market.ts';
import { formatMoney } from '../lib/money.ts';

const TICKS = [0, 5000, 10000, 15000];
const position = (value: number) => `${(100 * value) / PAY_SCALE}%`;

/** Faixa salarial das mulheres. A régua é a mesma em todos os gráficos, e o traço marca a mediana. */
export function PayChart({ pay }: { pay: PayRange }) {
  return (
    <div>
      <p className="font-display text-2xl leading-tight font-bold">Uma em cada quatro ganha {formatMoney(pay.high)} ou mais</p>
      <p className="mt-2">Metade ganha a partir de <strong>{formatMoney(pay.middle)}</strong>. A faixa começa em {formatMoney(pay.low)}.</p>
      <div aria-hidden="true" className="mr-5 mt-4">
        <div className="relative h-9">
          <span className="absolute inset-y-0 rounded-lg border-2 border-marinho bg-rosa" style={{ left: position(pay.low), width: position(pay.high - pay.low) }} />
          <span className="absolute inset-y-0 w-1.5 -translate-x-1/2 bg-marinho" style={{ left: position(pay.middle) }} />
        </div>
        <div className="relative mt-2 h-7 border-t-2 border-marinho/30 text-sm">
          {TICKS.map((tick) => (
            <span key={tick} className={`absolute top-1 whitespace-nowrap ${tick > 0 ? '-translate-x-1/2' : ''}`} style={{ left: position(tick) }}>{tick / 1000}{tick > 0 && ' mil'}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
