import '@fontsource-variable/gabarito';
import '@fontsource-variable/atkinson-hyperlegible-next';
import '../index.css';
import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';

export function renderPage(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(<MotionConfig reducedMotion="user">{page}</MotionConfig>);
}
