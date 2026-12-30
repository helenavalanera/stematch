import { useEffect, useId, useRef, useState } from 'react';

interface MenuProps<Value extends string> {
  label: string;
  /** Código de cada opção e o texto que aparece. */
  options: Record<Value, string>;
  selected: Value[];
  onChange: (selected: Value[]) => void;
  /** O que aparece quando nada está marcado. */
  emptyText?: string;
  /** Uma escolha só, como em uma ordem ou em um estado. */
  isSingle?: boolean;
}

/** Lista que abre no toque, nas cores do site. Aceita várias escolhas. */
export function Menu<Value extends string>({ label, options, selected, onChange, emptyText, isSingle }: MenuProps<Value>) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const values = Object.keys(options) as Value[];
  const text = values.filter((value) => selected.includes(value)).map((value) => options[value]).join(', ') || emptyText;

  useEffect(() => {
    if (!isOpen) return;
    box.current?.querySelector<HTMLInputElement>('input:checked')?.scrollIntoView({ block: 'nearest' });
    const closeOutside = (event: Event) => {
      if (!box.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    button.current?.focus();
  };

  const choose = (value: Value) => {
    if (isSingle) onChange([value]);
    else onChange(selected.includes(value) ? selected.filter((other) => other !== value) : [...selected, value]);
  };

  return (
    <div ref={box} className="relative" onKeyDown={(event) => { if (isOpen && event.key === 'Escape') close(); }}>
      <span id={`${id}-label`} className="font-semibold">{label}</span>
      <button
        ref={button}
        type="button"
        aria-expanded={isOpen}
        aria-labelledby={`${id}-label ${id}-text`}
        onClick={() => setIsOpen(!isOpen)}
        className="mt-1 flex min-h-13 w-full items-center justify-between gap-3 rounded-2xl border-2 border-marinho bg-white px-4 text-left"
      >
        <span id={`${id}-text`} className="truncate">{text}</span>
        <svg aria-hidden="true" viewBox="0 0 16 10" className={`w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          <path d="M2 2l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div role="group" aria-labelledby={`${id}-label`} className="absolute inset-x-0 z-20 mt-2 max-h-80 overflow-y-auto rounded-2xl border-2 border-marinho bg-white p-2 shadow-lg">
          {values.map((value) => (
            <label
              key={value}
              // Com o mouse, a escolha única fecha a lista. Pelo teclado, ela continua aberta para as setas.
              onClick={(event) => { if (isSingle && !(event.target instanceof HTMLInputElement)) setTimeout(close); }}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-1.5 hover:bg-rosa-claro has-checked:bg-rosa has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-marinho"
            >
              <input
                type={isSingle ? 'radio' : 'checkbox'}
                name={id}
                checked={selected.includes(value)}
                onChange={() => choose(value)}
                className="peer sr-only"
              />
              <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center border-2 border-marinho bg-white text-sm leading-none text-transparent peer-checked:bg-marinho peer-checked:text-white ${isSingle ? 'rounded-full' : 'rounded-md'}`}>✓</span>
              <span>{options[value]}</span>
            </label>
          ))}
          {!isSingle && selected.length > 0 && <button type="button" className="link px-3" onClick={() => onChange([])}>Limpar</button>}
        </div>
      )}
    </div>
  );
}
