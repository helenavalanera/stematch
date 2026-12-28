import '@fontsource-variable/gabarito';
import '@fontsource-variable/atkinson-hyperlegible-next';
import '../index.css';
import { MotionConfig } from 'motion/react';
import { useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';

export function renderPage(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(<Page>{page}</Page>);
}

function Page({ children }: { children: ReactNode }) {
  // O navegador procura o # do endereço antes de o React montar a página. Por isso, procuramos de novo.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
