import type { PayComparison, PayRange } from '../data/market.ts';
import { formatMoney } from '../lib/money.ts';

/** O fim da régua, em reais. */
const SCALE = 16000;
const TICKS = [0, 5000, 10000, 15000];
const position = (value: number) => `${(100 * value) / SCALE}%`;

/** Faixa salarial de mulheres e homens na mesma régua. O traço marca a mediana. */
export function PayChart({ pay }: { pay: PayComparison }) {
  return (
    <div>
      <p className="font-display text-xl font-semibold">
        {pay.isClear ? `Elas ganham ${Math.abs(pay.gap)}% ${pay.gap > 0 ? 'a menos' : 'a mais'}` : 'Sem diferença clara entre elas e eles'}
      </p>
      <dl className="mt-4 space-y-4">
        <PayRow label="Mulheres" range={pay.women} barStyle="bg-rosa" middleStyle="bg-marinho" />
        <PayRow label="Homens" range={pay.men} barStyle="bg-marinho" middleStyle="bg-white" />
      </dl>
      <div aria-hidden="true" className="relative mt-2 h-6 border-t-2 border-marinho/30 text-sm">
        {TICKS.map((tick) => (
          <span key={tick} className={`absolute top-1 whitespace-nowrap ${tick > 0 ? '-translate-x-1/2' : ''}`} style={{ left: position(tick) }}>{tick / 1000}{tick > 0 && ' mil'}</span>
        ))}
      </div>
    </div>
  );
}

interface PayRowProps {
  label: string;
  range: PayRange;
  barStyle: string;
  middleStyle: string;
}

function PayRow({ label, range, barStyle, middleStyle }: PayRowProps) {
  return (
    <div>
      <dt className="font-semibold">{label}</dt>
      <dd>
        <span className="block text-base">De {formatMoney(range.low)} a {formatMoney(range.high)}. Metade ganha até <strong>{formatMoney(range.middle)}</strong>.</span>
        <span aria-hidden="true" className="relative mt-1.5 block h-6">
          <span className={`absolute inset-y-0 rounded-md border-2 border-marinho ${barStyle}`} style={{ left: position(range.low), width: position(range.high - range.low) }} />
          <span className={`absolute inset-y-0.5 w-1 -translate-x-1/2 ${middleStyle}`} style={{ left: position(range.middle) }} />
        </span>
      </dd>
    </div>
  );
}
