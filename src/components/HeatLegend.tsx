interface HeatLegendProps {
  title: string;
  scale: { color: string; label: string }[];
  /** Mostra a cor de quem não tem dados. */
  hasEmpty?: boolean;
}

export const NO_DATA_COLOR = '#ffffff';

export function HeatLegend({ title, scale, hasEmpty }: HeatLegendProps) {
  return (
    <>
      <p className="mt-4 font-semibold">{title}</p>
      <ul className="mt-2 grid max-w-[36rem] grid-cols-5 text-sm sm:text-base">
        {scale.map(({ color, label }) => (
          <li key={color}><span className="block h-4 border-y-2 border-marinho" style={{ background: color }} />{label}</li>
        ))}
      </ul>
      {hasEmpty && <p className="mt-2 text-base">Em branco: o IBGE fez poucas entrevistas para calcular.</p>}
    </>
  );
}
