import { motion } from 'motion/react';

/** O círculo é STEM. A peça que chega para fechá-lo é ela. */
export function LogoSymbol({ isAnimated = false, className }: { isAnimated?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round">
      <path d="M51.67 37.82A22 22 0 1 1 26.18 12.33" />
      <motion.path
        d="M38.24 13.6A22 22 0 0 1 50.4 25.76"
        initial={isAnimated ? { x: 13, y: -13 } : false}
        animate={{ x: 4, y: -4 }}
        transition={{ type: 'spring', stiffness: 90, damping: 11, delay: 0.5 }}
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
      <LogoSymbol className="size-9" />
      STEMatch
    </span>
  );
}
