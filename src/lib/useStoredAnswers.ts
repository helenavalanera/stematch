import { useEffect, useState } from 'react';
import { ANSWERS, CARDS, TIEBREAK, type Answer, type CircleId } from '../data/cards.ts';

const STORAGE_KEY = 'stematch-respostas';

export interface StoredAnswers {
  answers: Answer[];
  /** O que ela escolheu no desempate, se houve um. */
  choice: CircleId | null;
}

export const NO_ANSWERS: StoredAnswers = { answers: [], choice: null };

function load(): StoredAnswers {
  try {
    const { answers, choice } = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    const isValid =
      Array.isArray(answers) &&
      answers.length <= CARDS.length &&
      answers.every((item) => ANSWERS.some(({ id }) => id === item));
    return isValid ? { answers, choice: Object.hasOwn(TIEBREAK, String(choice)) ? choice : null } : NO_ANSWERS;
  } catch {
    return NO_ANSWERS;
  }
}

/** Guarda as respostas só neste navegador, na ordem dos cards. */
export function useStoredAnswers() {
  const [stored, setStored] = useState<StoredAnswers>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Sem armazenamento (aba anônima, por exemplo), o fluxo funciona igual.
    }
  }, [stored]);

  return [stored, setStored] as const;
}
