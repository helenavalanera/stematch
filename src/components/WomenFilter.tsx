import { REGIONS, STAGES, type Stage } from '../data/women.ts';
import type { Preference } from '../lib/pickWomen.ts';

interface WomenFilterProps {
  value: Preference | undefined;
  onChange: (value: Preference | undefined) => void;
}

/** Escolha de um lugar ou momento de carreira, usada no resultado e na página de mulheres. */
export function WomenFilter({ value, onChange }: WomenFilterProps) {
  return (
    <label className="block font-semibold">
      Quero ver mulheres
      <select
        value={value ?? ''}
        onChange={(event) => onChange((event.target.value || undefined) as Preference | undefined)}
        className="mt-1 block min-h-13 w-full rounded-2xl border-2 border-marinho bg-white px-4 font-normal"
      >
        <option value="">De todos os lugares e momentos</option>
        <optgroup label="Momento">
          <option value="switched">Mudaram de área</option>
          {(Object.keys(STAGES) as Stage[]).map((stage) => <option key={stage} value={stage}>{STAGES[stage]}</option>)}
        </optgroup>
        <optgroup label="Lugar">
          {REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
        </optgroup>
      </select>
    </label>
  );
}
