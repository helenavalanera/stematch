import { useId } from 'react';

/*
 * STEM (lado azul) e MATCH (lado rosa) dividem o mesmo M, que fica na interseção.
 * Só o contorno segue a cor do texto, para a logo aparecer em fundo claro e escuro.
 * Letras da fonte Gabarito (licença SIL OFL), já convertidas em desenho. Todas vão de y = 36 a y = 104.
 */
const STE = 'M62 104Q56.2 104 51.3 102.3Q46.3 100.6 42.5 97.2Q38.6 93.9 36 88.8L47.8 81.3Q50.4 85.4 54.4 87.6Q58.4 89.9 62.9 89.9Q66.7 89.9 68.6 88.4Q70.5 86.8 70.5 84.4Q70.5 82.8 69.6 81.6Q68.8 80.4 66.4 79.3Q64.1 78.2 59.6 77.2Q51.5 75.3 46.7 72.4Q41.9 69.6 40 65.5Q38 61.5 38 56.4Q38 50.6 40.9 46Q43.8 41.4 49.2 38.7Q54.7 36 62.1 36Q70.6 36 76.5 39.3Q82.4 42.7 85.8 48L74 56.4Q71.6 53.3 68.1 51.9Q64.5 50.6 61.1 50.6Q57.6 50.6 55.5 51.9Q53.5 53.3 53.5 55.7Q53.5 58 55.6 59.4Q57.8 60.9 64.1 62.4Q72.1 64.2 77 67Q82 69.8 84.3 73.9Q86.6 77.9 86.6 83.7Q86.6 89.6 83.6 94.1Q80.7 98.7 75.1 101.4Q69.6 104 62 104ZM117.3 104V42.6H133.6V104ZM97.6 51.7V36H153.5V51.7ZM174.9 77.7V62.3H203V77.7ZM174.6 51.4 180.7 44.6V96L174.1 88.6H208.5V104H164.5V36H208.5V51.4Z';
const M = 'M249.7 104 261.5 36H276.1L291.5 81.4H290.5L305.9 36H320.4L332.3 104H316.3L311.9 74.3Q311 68.6 310.3 62.8Q309.6 57 309 51.2H313.6Q312.1 57.2 310.7 62.8Q309.3 68.4 307.4 74L297.4 103.4H284.6L274.6 74Q272.7 68.4 271.3 62.8Q269.8 57.2 268.4 51.2H273Q272.4 57 271.7 62.8Q271 68.6 270.1 74.3L265.7 104Z';
const ATCH = 'M389.6 77.5H420V92.5H389.6ZM374 104 398.1 36H415.1L437.6 104H421.3L403.7 47H409.6L390.2 104ZM468.3 104V42.6H484.6V104ZM448.6 51.7V36H504.5V51.7ZM549 104Q538.7 104 531.2 99.7Q523.7 95.3 519.6 87.7Q515.5 80 515.5 70Q515.5 62.5 518 56.3Q520.4 50.1 524.8 45.5Q529.3 40.9 535.4 38.5Q541.5 36 549 36Q560.6 36 568.1 41.2Q575.7 46.3 579.4 56.2L565.4 61.8Q562.7 56.4 558.7 53.8Q554.7 51.1 549 51.1Q543.9 51.1 539.9 53.4Q535.9 55.7 533.7 60Q531.5 64.2 531.5 70Q531.5 75.8 533.7 80Q535.9 84.3 539.9 86.5Q543.9 88.8 549 88.8Q554.7 88.8 558.7 86.2Q562.7 83.6 565.4 78.2L579.4 83.8Q575.7 93.7 568.1 98.8Q560.6 104 549 104ZM630.9 104V36H647.2V104ZM590.4 104V36H606.6V104ZM600.8 78.5V62.8H636.5V78.5Z';

const BLUE = 'var(--color-marinho)';
const PINK = 'var(--color-rosa)';
/** Cor da interseção: rosa escuro, para o M branco ter contraste. */
const MEETING = '#b0406f';

/** Centro do M. */
const CENTER = 291;

/** Ícone da marca: os dois lados se cruzam no M. Na aba do navegador, só o M (public/favicon.svg). */
export function LogoIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 188 140" aria-hidden="true" className={className}>
      <clipPath id={id}><circle cx="70" cy="70" r="66" /></clipPath>
      <circle cx="70" cy="70" r="66" fill={BLUE} />
      <circle cx="118" cy="70" r="66" fill={PINK} />
      <circle cx="118" cy="70" r="66" fill={MEETING} clipPath={`url(#${id})`} />
      <g fill="none" stroke="currentColor" strokeWidth="7">
        <circle cx="70" cy="70" r="66" />
        <circle cx="118" cy="70" r="66" />
      </g>
      <path d={M} fill="#fff" transform={`translate(94 70) scale(0.7) translate(${-CENTER} -70)`} />
    </svg>
  );
}

/** Logo completa. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 683 140" role="img" aria-label="STEMatch" className={className}>
      <g stroke="currentColor" strokeWidth="7">
        <path d={`M${CENTER} 4H70a66 66 0 0 0 0 132H${CENTER}`} fill={BLUE} />
        <path d={`M${CENTER} 4H613a66 66 0 0 1 0 132H${CENTER}`} fill={PINK} />
        <circle cx={CENTER} cy="70" r="66" fill={MEETING} />
      </g>
      <path d={STE} fill={PINK} />
      <path d={M} fill="#fff" />
      <path d={ATCH} fill={BLUE} />
    </svg>
  );
}
