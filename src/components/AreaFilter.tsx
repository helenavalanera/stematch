import type { CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { Chip } from './Chip.tsx';

interface AreaFilterProps {
  selected: CircleId[];
  onChange: (circleIds: CircleId[]) => void;
}

/** Liga e desliga áreas. Nenhuma marcada significa todas. */
export function AreaFilter({ selected, onChange }: AreaFilterProps) {
  const toggle = (id: CircleId) =>
    onChange(selected.includes(id) ? selected.filter((other) => other !== id) : [...selected, id]);

  return (
    <fieldset className="mt-6">
      <legend className="font-semibold">Área</legend>
      <div className="mt-2 flex flex-wrap gap-2.5">
        {TIMELINE.map(({ id, area }) => (
          <Chip key={id} checked={selected.includes(id)} onChange={() => toggle(id)}>{area}</Chip>
        ))}
      </div>
    </fieldset>
  );
}
