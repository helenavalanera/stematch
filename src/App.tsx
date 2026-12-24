import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Communities } from './components/Communities.tsx';
import { Deck } from './components/Deck.tsx';
import { Footer } from './components/Footer.tsx';
import { News } from './components/News.tsx';
import { Result } from './components/Result.tsx';
import { Stories } from './components/Stories.tsx';
import { WomenLikeYou } from './components/WomenLikeYou.tsx';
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
      <main>
        <Deck
          answers={answers}
          onAnswer={(answer) => setAnswers((current) => (current.length < CARDS.length ? [...current, answer] : current))}
          onUndo={undo}
          onSeeResult={openResult}
        />
        {isResultOpen && (
          <Result answers={answers} circleIds={circleIds} headingRef={resultHeading} onRestart={restart} />
        )}
        {circleIds.length > 0 && <WomenLikeYou answers={answers} />}
        <Communities selected={selectedArea} onSelect={setChosenArea} />
        <News />
        <Stories />
      </main>
      <Footer root="./" />

      {/* O azul-marinho do resultado toma a tela em círculo antes de mostrar a seção. */}
      {isRevealing && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-marinho"
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(110% at 50% 50%)' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={showResult}
        />
      )}
    </>
  );
}
