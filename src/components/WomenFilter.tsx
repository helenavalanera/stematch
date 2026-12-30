import { REGIONS, STAGES, type Region } from '../data/women.ts';
import type { Moment, WomenPreferences } from '../lib/pickWomen.ts';
import { Menu } from './Menu.tsx';

const MOMENTS: Record<Moment, string> = { switched: 'Mudaram de área', ...STAGES };
const PLACES = Object.fromEntries(REGIONS.map((region) => [region, region])) as Record<Region, string>;

interface WomenFilterProps {
  value: WomenPreferences;
  onChange: (value: WomenPreferences) => void;
}

/** Momentos de carreira e lugares, usados no resultado e na página de mulheres. */
export function WomenFilter({ value, onChange }: WomenFilterProps) {
  return (
    <>
      <Menu label="Momento" emptyText="Todos os momentos" options={MOMENTS} selected={value.moments} onChange={(moments) => onChange({ ...value, moments })} />
      <Menu label="Lugar" emptyText="Todos os lugares" options={PLACES} selected={value.places} onChange={(places) => onChange({ ...value, places })} />
    </>
  );
}
