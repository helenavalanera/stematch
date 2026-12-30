import { Affinity } from '../components/Affinity.tsx';
import { CARDS } from '../data/cards.ts';
import { CIRCLES } from '../data/circles.ts';
import { MATCH_TITLE } from '../data/resources.ts';
import { findCircle } from '../lib/match.ts';
import { useStoredAnswers } from '../lib/useStoredAnswers.ts';

/** O resultado do quiz, no topo do espaço dela. Sem respostas neste navegador, convida para o quiz. */
export function MatchCard() {
  const [{ answers, choice }] = useStoredAnswers();
  const circleId = answers.length === CARDS.length ? findCircle(answers, choice) : null;

  if (!circleId) {
    return (
      <section className="mb-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-3xl bg-marinho p-6 text-white sm:p-8">
        <div>
          <h2 className="text-3xl">Qual área combina com você?</h2>
          <p className="mt-2">São 12 situações do dia a dia. O resultado aparece aqui.</p>
        </div>
        <a href="../?site#cards" className="button button-small button-light">{MATCH_TITLE}</a>
      </section>
    );
  }

  const circle = CIRCLES[circleId];
  return (
    <section className="mb-7 grid items-center gap-x-10 gap-y-6 rounded-3xl bg-marinho p-6 text-white sm:p-8 md:grid-cols-[auto_1fr]">
      <img src={circle.portrait} alt={circle.portraitAlt} width="176" height="176" className="size-28 rounded-full border-4 border-rosa md:size-44" />
      <div>
        <h2 className="text-3xl">Seu match é com {circle.area.toLowerCase()}</h2>
        <p className="mt-2">{circle.name} {circle.everyday}</p>
        <Affinity answers={answers} />
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="#pessoas" className="button button-small button-light">Ver minhas GirlMatches</a>
          <a href="../?site#resultado" className="link">Ver o resultado completo</a>
        </div>
      </div>
    </section>
  );
}
