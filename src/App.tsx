import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Communities } from './components/Communities.tsx';
import { Deck } from './components/Deck.tsx';
import { Footer } from './components/Footer.tsx';
import { Hero } from './components/Hero.tsx';
import { Result, resultColor } from './components/Result.tsx';
import { Timeline } from './components/Timeline.tsx';
import { CARDS, type CircleId } from './data/cards.ts';
import { findCircles } from './lib/match.ts';
import { useStoredAnswers } from './lib/useStoredAnswers.ts';

export default function App() {
  const [answers, setAnswers] = useStoredAnswers();
  const [chosenArea, setChosenArea] = useState<CircleId | null>(null);
  const [isResultOpen, setIsResultOpen] = useState(answers.length === CARDS.length);
  const [isRevealing, setIsRevealing] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const resultHeading = useRef<HTMLHeadingElement>(null);

  const circleIds = isResultOpen ? findCircles(answers) : [];
  const selectedArea = chosenArea ?? circleIds[0] ?? 'ada';

  // Links com # antes do React montar a página não encontram a seção.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  const openResult = () => {
    setIsResultOpen(true);
    setIsRevealing(true);
  };

  const showResult = () => {
    document.getElementById('resultado')?.scrollIntoView();
    resultHeading.current?.focus({ preventScroll: true });
    setIsRevealing(false);
  };

  const undo = () => {
    setAnswers((current) => current.slice(0, -1));
    setIsResultOpen(false);
  };

  const restart = () => {
    setAnswers([]);
    setIsResultOpen(false);
    setChosenArea(null);
    document.getElementById('cards')?.scrollIntoView();
  };

  return (
    <>
      <Hero />
      <main>
        <Timeline />
        <Deck
          answers={answers}
          onAnswer={(answer) => setAnswers((current) => (current.length < CARDS.length ? [...current, answer] : current))}
          onUndo={undo}
          onSeeResult={openResult}
        />
        {isResultOpen && (
          <Result answers={answers} circleIds={circleIds} headingRef={resultHeading} onRestart={restart} />
        )}
        <Communities selected={selectedArea} onSelect={setChosenArea} />
      </main>
      <Footer>
        <a className="link" href="./pitch/">Pitch do projeto</a>
      </Footer>

      {/* A cor do resultado toma a tela em círculo antes de mostrar a seção. */}
      {isRevealing && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-50"
          style={{ background: resultColor(circleIds) }}
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(110% at 50% 50%)' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={showResult}
        />
      )}
    </>
  );
}
