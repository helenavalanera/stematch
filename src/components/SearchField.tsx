interface SearchFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function SearchField({ label, value, onChange }: SearchFieldProps) {
  return (
    <label className="block font-semibold">
      {label}
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 block min-h-13 w-full rounded-2xl border-2 border-marinho bg-white px-4 font-normal"
      />
    </label>
  );
}
