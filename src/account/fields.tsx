import { useId, type ComponentProps, type ReactNode } from 'react';

const INPUT = 'mt-1 block w-full rounded-2xl border-2 border-marinho bg-white px-4 py-3';

interface FieldProps extends ComponentProps<'input'> {
  label: string;
  hint?: string;
}

export function Field({ label, hint, ...input }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-semibold">{label}</label>
      <input id={id} aria-describedby={hint && `${id}-hint`} className={INPUT} {...input} />
      {hint && <p id={`${id}-hint`} className="mt-1 text-base">{hint}</p>}
    </div>
  );
}

export function TextArea({ label, ...input }: { label: string } & ComponentProps<'textarea'>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-semibold">{label}</label>
      <textarea id={id} rows={3} className={INPUT} {...input} />
    </div>
  );
}

interface SelectProps extends ComponentProps<'select'> {
  label: string;
  /** Código de cada opção e o texto que aparece. */
  options: Record<string, string>;
}

export function Select({ label, options, ...select }: SelectProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-semibold">{label}</label>
      <select id={id} className={`${INPUT} min-h-13`} {...select}>
        <option value="">Escolha uma opção</option>
        {Object.entries(options).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </div>
  );
}

export function Checkbox({ children, ...input }: { children: ReactNode } & ComponentProps<'input'>) {
  return (
    <label className="flex min-h-11 items-start gap-3 py-1">
      <input type="checkbox" className="mt-0.5 size-6 shrink-0 accent-marinho" {...input} />
      <span>{children}</span>
    </label>
  );
}

export function Message({ children }: { children: string }) {
  return <p role="status" className="min-h-7 font-semibold">{children}</p>;
}
