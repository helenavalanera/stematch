import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { Communities } from './components/Communities.tsx';
import { Deck } from './components/Deck.tsx';
import { Footer } from './components/Footer.tsx';
import { Result } from './components/Result.tsx';
import { WomenLikeYou } from './components/WomenLikeYou.tsx';
import { CareerScenes } from './home/CareerScenes.tsx';
import { MarketStrip } from './home/MarketStrip.tsx';
import { NextSteps } from './home/NextSteps.tsx';
import { PayHighlights } from './home/PayHighlights.tsx';
import { CARDS, type Answer, type CircleId } from './data/cards.ts';
import { findCircle, findCircles } from './lib/match.ts';
import { NO_ANSWERS, useStoredAnswers } from './lib/useStoredAnswers.ts';

export default function App() {
  const [{ answers, choice }, setStored] = useStoredAnswers();
  const [chosenArea, setChosenArea] = useState<CircleId | null>(null);
  const circleId = findCircle(answers, choice);
  const isComplete = answers.length === CARDS.length;
  const tiedCircles = isComplete && !circleId ? findCircles(answers) : [];
  const [isResultOpen, setIsResultOpen] = useState(isComplete && tiedCircles.length === 0);
  const [isRevealing, setIsRevealing] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const resultHeading = useRef<HTMLHeadingElement>(null);

  const selectedArea = chosenArea ?? (isResultOpen ? circleId : null) ?? 'ada';

  const answer = (value: Answer) =>
    setStored((current) =>
      current.answers.length < CARDS.length ? { answers: [...current.answers, value], choice: null } : current,
    );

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
    setStored((current) => ({ answers: current.answers.slice(0, -1), choice: null }));
    setIsResultOpen(false);
    setChosenArea(null);
  };

  const restart = () => {
    setStored(NO_ANSWERS);
    setIsResultOpen(false);
    setChosenArea(null);
    document.getElementById('cards')?.scrollIntoView();
  };

  return (
    <>
      <main>
        <Deck
          answers={answers}
          tiedCircles={tiedCircles}
          onChoose={(id) => {
            setStored({ answers, choice: id });
            openResult();
          }}
          onAnswer={answer}
          onUndo={undo}
          onSeeResult={openResult}
        />
        {isResultOpen && <Result answers={answers} circleId={circleId} headingRef={resultHeading} onRestart={restart} />}
        {isResultOpen && circleId && <WomenLikeYou circleId={circleId} answers={answers} />}
        {isResultOpen && <Communities selected={selectedArea} onSelect={setChosenArea} />}
        <CareerScenes />
        <MarketStrip />
        <PayHighlights />
        <NextSteps />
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
