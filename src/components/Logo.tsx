import { useId } from 'react';
import { motion } from 'motion/react';

/*
 * Grade da logo: todas as letras vão de y = 99 (topo) a y = 231 (base).
 * S, T, E e M têm 112 de largura e 14 de espaço entre elas. A borda do vidro e o braço do guindaste ficam em y = 60.
 */

/** Traçado do S: começa na ponta de cima e termina na de baixo. */
const S = 'M95.5 126.75A41 25.5 0 0 0 19 139.5C19 157 40 161 60 165S101 173 101 190.5A41 25.5 0 0 1 24.5 203.25';

/** Letras "atch" da fonte Pacifico (licença SIL OFL), já convertidas em desenho. */
const ATCH = [
  { x: 0, shape: 'M35 158Q35 238 72.0 309.5Q109 381 170.5 424.5Q232 468 301 468Q323 468 330.5 459.5Q338 451 343 429Q364 433 387 433Q436 433 436 398Q436 377 421 298Q398 183 398 138Q398 123 405.5 114.0Q413 105 425 105Q444 105 471.0 129.5Q498 154 544 209Q556 223 571 223Q584 223 591.5 211.0Q599 199 599 178Q599 138 580 116Q539 65 493.0 30.0Q447 -5 404 -5Q371 -5 343.5 17.5Q316 40 302 79Q250 -5 171 -5Q109 -5 72.0 40.0Q35 85 35 158ZM278 191 315 375Q273 374 237.5 343.5Q202 313 181.0 263.0Q160 213 160 157Q160 126 172.5 111.0Q185 96 207 96Q229 96 249.0 122.0Q269 148 278 191Z' },
  { x: 470, shape: 'M522 178Q522 138 503 116Q460 63 409.0 29.0Q358 -5 292 -5Q88 -5 88 282Q88 326 91 371H52Q22 371 11.5 382.0Q1 393 1 417Q1 473 46 473H103Q120 583 155.0 674.0Q190 765 239.5 819.0Q289 873 346 873Q388 873 412.0 836.0Q436 799 436 743Q436 588 306 473H418Q434 473 441.0 466.0Q448 459 448 440Q448 371 335 371H213Q211 321 211 293Q211 189 235.5 147.0Q260 105 313 105Q356 105 389.0 131.0Q422 157 467 209Q479 223 494 223Q507 223 514.5 211.0Q522 199 522 178ZM223 488Q282 539 311.5 602.5Q341 666 341 718Q341 777 319 777Q304 777 285.5 739.5Q267 702 250.5 635.5Q234 569 223 488Z' },
  { x: 863, shape: 'M32 197Q32 278 64.0 339.0Q96 400 147.0 433.0Q198 466 254 466Q309 466 339.5 433.5Q370 401 370 350Q370 308 351.5 279.0Q333 250 303 250Q284 250 272.5 259.0Q261 268 261 284Q261 291 263.0 300.0Q265 309 266 313Q271 328 271 341Q271 354 264.5 361.0Q258 368 246 368Q223 368 203.0 347.5Q183 327 171.0 292.0Q159 257 159 215Q159 99 260 99Q301 99 348.5 126.5Q396 154 442 209Q454 223 469 223Q482 223 489.5 211.0Q497 199 497 178Q497 140 478 116Q431 58 365.5 26.5Q300 -5 239 -5Q141 -5 86.5 50.5Q32 106 32 197Z' },
  { x: 1231, shape: 'M631 178Q631 138 612 116Q566 63 517.5 29.0Q469 -5 407 -5Q356 -5 330.0 24.5Q304 54 304 110Q304 138 318 210Q331 273 331 297Q331 313 320 313Q307 313 283.0 279.5Q259 246 235.0 191.0Q211 136 196 75Q177 -5 102 -5Q72 -5 62.5 16.5Q53 38 53 94Q53 126 54 145L55 225Q55 379 86.5 546.0Q118 713 179.5 826.5Q241 940 327 940Q373 940 401.5 900.5Q430 861 430 798Q430 697 371.0 588.5Q312 480 179 335Q176 283 176 228Q209 313 249.5 366.5Q290 420 329.5 443.0Q369 466 402 466Q467 466 467 401Q467 362 445 260Q426 173 426 145Q426 105 455 105Q475 105 502.5 129.5Q530 154 576 209Q588 223 603 223Q616 223 623.5 211.0Q631 199 631 178ZM190 460Q252 533 292.5 619.0Q333 705 333 775Q333 807 326.0 824.0Q319 841 306 841Q288 841 266.0 789.5Q244 738 223.5 650.5Q203 563 190 460Z' },
];

/** S como balão de laboratório: o vidro, o espaço vazio e o líquido. */
function Flask() {
  const id = useId();
  return (
    <>
      <mask id={`${id}glass`} maskUnits="userSpaceOnUse" x="0" y="0" width="130" height="250">
        <path d="M0 0H130V250H0Z" fill="#fff" />
        <path d={S} stroke="#000" strokeWidth="16" />
        <path d="M52 118V55H68V118Z" fill="#000" />
      </mask>
      <clipPath id={`${id}liquid`}>
        <path d="M0 147q6-6 12 0t12 0 12 0 12 0H130V240H0Z" />
      </clipPath>
      <g mask={`url(#${id}glass)`}>
        <path d={S} stroke="currentColor" strokeWidth="30" />
        <path d="M45 112V60H75V112Z" fill="currentColor" />
        <path d="M40 60H80" stroke="currentColor" strokeWidth="9" />
      </g>
      <path d={S} stroke="currentColor" strokeWidth="20" clipPath={`url(#${id}liquid)`} />
      <path d="M61 101h0M57 85h0M63 71h0M57 48h0M64 36h0" stroke="currentColor" strokeWidth="7" />
    </>
  );
}

/** Ícone da marca: só o S. */
export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="2 30 116 203" aria-hidden="true" className={className} fill="none" strokeLinecap="round">
      <Flask />
    </svg>
  );
}

/**
 * Logo completa. Cada letra é uma área: S de vidro (ciência), T entre sinais de código (tecnologia),
 * E de guindaste (engenharia) e M de régua (matemática). Os recortes são transparentes: serve em qualquer fundo.
 */
export function Logo({ isAnimated = false, className }: { isAnimated?: boolean; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="2 30 766 203" role="img" aria-label="STEMatch" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Flask />

      {/* T */}
      <path d="M144 113H228M186 113V217" stroke="currentColor" strokeWidth="28" />
      <path d="M157 153L141 171L157 189M215 153L231 171L215 189" stroke="currentColor" strokeWidth="11" />

      {/* Recortes do E (treliça) e do M (marcas da régua e pontos) */}
      <mask id={`${id}cuts`} maskUnits="userSpaceOnUse" x="230" y="0" width="270" height="250">
        <path d="M230 0H500V250H230Z" fill="#fff" />
        <g stroke="#000" strokeWidth="3.5">
          <path d="M262 212L278 194L262 176L278 158L262 140L278 122L262 104L278 86L262 70" />
          <path d="M382 214h12M382 198h7M382 182h12M382 166h7M382 150h12M382 134h7" />
          <path d="M494 214h-12M494 198h-7M494 182h-12M494 166h-7M494 150h-12M494 134h-7" />
          <path d="M396 113h0M438 172h0M480 113h0" strokeWidth="11" />
        </g>
      </mask>
      <g mask={`url(#${id}cuts)`} stroke="currentColor" strokeWidth="28">
        <path d="M270 62V217" strokeLinecap="butt" />
        <path d="M256 217a14 14 0 0 0 14 14h84a14 14 0 0 0 0-28h-84Z" fill="currentColor" stroke="none" />
        <path d="M270 165H354" />
        <path d="M396 217V113L438 172L480 113V217" />
      </g>

      {/* Guindaste: a peça que faltava no E chega por ele */}
      <path d="M240 60H380" stroke="currentColor" strokeWidth="9" />
      <path d="M270 60V34L368 58M270 34L246 58" stroke="currentColor" strokeWidth="4" />
      <rect x="235" y="58" width="20" height="17" rx="3" fill="currentColor" />
      <clipPath id={`${id}crane`}><path d="M286 60H380V150H286Z" /></clipPath>
      <g clipPath={`url(#${id}crane)`} stroke="currentColor">
        <motion.g
          initial={isAnimated ? { y: -20 } : false}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 45, damping: 9, delay: 0.5 }}
        >
          <path d="M333 40V80L313 102M333 80L353 102" strokeWidth="4" />
          <path d="M312 113H354" strokeWidth="28" />
        </motion.g>
      </g>

      <g transform="translate(503 230.3) scale(0.14 -0.14)" fill="currentColor">
        {ATCH.map(({ x, shape }) => <path key={x} transform={`translate(${x} 0)`} d={shape} />)}
      </g>
    </svg>
  );
}
