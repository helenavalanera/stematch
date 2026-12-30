import elasNaEngenharia from '../assets/logos/elas-na-engenharia.webp';
import meninasDigitais from '../assets/logos/meninas-digitais.webp';
import olimpiadaBiologia from '../assets/logos/olimpiada-biologia.webp';
import pyladies from '../assets/logos/pyladies.webp';
import rladies from '../assets/logos/rladies.svg';
import womakerscode from '../assets/logos/womakerscode.webp';
import { PARTNERS_URL } from './partners.ts';

/** Redes com grupos em vários estados. São os filtros do mapa. */
export const MAP_NETWORKS = [
  { name: 'PyLadies', logo: pyladies },
  { name: 'R-Ladies', logo: rladies },
  { name: 'Meninas Digitais', logo: meninasDigitais },
];

// Logos copiados dos sites oficiais em 30/12/2026. Cada um pertence à sua comunidade.
const BY_NAME: Record<string, string> = {
  PyLadies: pyladies,
  'R-Ladies': rladies,
  WoMakersCode: womakerscode,
  'Olimpíada Feminina de Biologia': olimpiadaBiologia,
  'Elas na Engenharia': elasNaEngenharia,
};

/** O logo da comunidade ou da rede de que ela faz parte. */
export function logoOf({ name, url }: { name: string; url: string }): string | undefined {
  if (url.startsWith(PARTNERS_URL)) return meninasDigitais;
  const key = Object.keys(BY_NAME).find((part) => name.includes(part));
  return key && BY_NAME[key];
}
