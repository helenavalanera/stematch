interface TabsProps<Id extends string> {
  label: string;
  options: Record<Id, string>;
  selected: Id;
  onSelect: (id: Id) => void;
}

/** Filtros em linha. No celular, a linha desliza. */
export function Tabs<Id extends string>({ label, options, selected, onSelect }: TabsProps<Id>) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {(Object.keys(options) as Id[]).map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === selected}
          onClick={() => onSelect(id)}
          className="min-h-11 shrink-0 rounded-full border-2 border-marinho bg-white px-4 text-base font-semibold whitespace-nowrap aria-pressed:bg-marinho aria-pressed:text-white"
        >
          {options[id]}
        </button>
      ))}
    </div>
  );
}
