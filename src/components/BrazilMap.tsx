import { STATES, type State } from '../data/initiatives.ts';
import { MARKET } from '../data/market.ts';

const ALL = Object.keys(STATES) as State[];
const BY_NAME = [...ALL].sort((a, b) => STATES[a].localeCompare(STATES[b], 'pt-BR'));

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
}

/** Mapa do Brasil com estados clicáveis. Use junto com o StateSelect, que funciona pelo teclado. */
export function BrazilMap({ selected, onSelect, label, colorOf, hintOf, border = 'white' }: BrazilMapProps) {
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
    </svg>
  );
}

/** A mesma escolha em lista: serve para o teclado e para os estados pequenos no celular. */
export function StateSelect({ selected, onSelect }: StateChoice) {
  return (
    <label className="block max-w-[22rem] font-semibold">
      Escolha um estado
      <select value={selected} onChange={(event) => onSelect(event.target.value as State)} className="mt-1 block min-h-13 w-full rounded-2xl border-2 border-marinho bg-white px-4 font-normal">
        {BY_NAME.map((uf) => <option key={uf} value={uf}>{STATES[uf]}</option>)}
      </select>
    </label>
  );
}
