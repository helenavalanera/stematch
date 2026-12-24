import type { ComponentProps } from 'react';

/** Opção que liga e desliga, usada para círculos e interesses. */
export function Chip({ children, ...input }: { children: string } & ComponentProps<'input'>) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center rounded-full border-2 border-marinho bg-white px-4 font-semibold transition-colors has-checked:bg-marinho has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-marinho">
      <input type="checkbox" className="sr-only" {...input} />
      {children}
    </label>
  );
}
