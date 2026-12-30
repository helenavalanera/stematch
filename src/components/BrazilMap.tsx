import { STATES, type State } from '../data/initiatives.ts';
import { MARKET } from '../data/market.ts';
import { Menu } from './Menu.tsx';

const ALL = Object.keys(STATES) as State[];
const BY_NAME = Object.fromEntries([...ALL].sort((a, b) => STATES[a].localeCompare(STATES[b], 'pt-BR')).map((uf) => [uf, STATES[uf]])) as Record<State, string>;

/** Tamanho do logo no mapa, na escala do desenho. */
const PIN = 38;

/** O meio da maior parte do contorno, para pôr o logo. */
function centerOf(shape: string): [number, number] {
  const parts = shape.split('M').filter(Boolean).map((part) => [...part.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]));
  const points = parts.sort((a, b) => b.length - a.length)[0];
  let area = 0;
  let x = 0;
  let y = 0;
  points.forEach(([x1, y1], index) => {
    const [x2, y2] = points[(index + 1) % points.length];
    const cross = x1 * y2 - x2 * y1;
    area += cross;
    x += (x1 + x2) * cross;
    y += (y1 + y2) * cross;
  });
  return [x / (3 * area), y / (3 * area)];
}

interface StateChoice {
  selected: State;
  onSelect: (uf: State) => void;
}

interface BrazilMapProps extends StateChoice {
  label: string;
  colorOf: (uf: State) => string;
  /** O que aparece ao passar o mouse, depois do nome do estado. */
  hintOf: (uf: State) => string;
  border?: string;
  /** Imagem pequena sobre o estado. */
  pinOf?: (uf: State) => string | undefined;
}

/** Mapa do Brasil com estados clicáveis. Use junto com o StateSelect, que funciona pelo teclado. */
export function BrazilMap({ selected, onSelect, label, colorOf, hintOf, border = 'white', pinOf }: BrazilMapProps) {
  return (
    <svg viewBox="-4 -4 776 796" role="img" aria-label={label} className="w-full max-w-[40rem]">
      {/* O estado escolhido vem por último, para o contorno dele ficar por cima. */}
      {[...ALL.filter((uf) => uf !== selected), selected].map((uf) => (
        <path
          key={uf}
          d={MARKET.states[uf].shape}
          fill={colorOf(uf)}
          stroke={uf === selected ? 'var(--color-marinho)' : border}
          strokeWidth={uf === selected ? 7 : 2.5}
          strokeLinejoin="round"
          className="cursor-pointer transition-opacity hover:opacity-75"
          onClick={() => onSelect(uf)}
        >
          <title>{`${STATES[uf]}: ${hintOf(uf)}`}</title>
        </path>
      ))}
      {pinOf && ALL.map((uf) => {
        const pin = pinOf(uf);
        if (!pin) return null;
        const [x, y] = centerOf(MARKET.states[uf].shape);
        return (
          <g key={uf} className="pointer-events-none">
            <circle cx={x} cy={y} r={PIN / 2 + 1} fill="white" />
            <image href={pin} x={x - PIN / 2} y={y - PIN / 2} width={PIN} height={PIN} />
          </g>
        );
      })}
    </svg>
  );
}

/** A mesma escolha em lista: serve para o teclado e para os estados pequenos no celular. */
export function StateSelect({ selected, onSelect }: StateChoice) {
  return (
    <div className="max-w-[22rem]">
      <Menu label="Escolha um estado" options={BY_NAME} selected={[selected]} onChange={([uf]) => onSelect(uf)} isSingle />
    </div>
  );
}
