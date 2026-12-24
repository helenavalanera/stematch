import '@fontsource-variable/gabarito';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './index.css';
import { MotionConfig } from 'motion/react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>,
);
