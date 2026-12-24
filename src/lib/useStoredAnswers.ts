import { useEffect, useState } from 'react';
import { ANSWERS, CARDS, type Answer } from '../data/cards.ts';

const STORAGE_KEY = 'stematch-respostas';

function load(): Answer[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    const isValid =
      Array.isArray(saved) &&
      saved.length <= CARDS.length &&
      saved.every((item) => ANSWERS.some(({ id }) => id === item));
    return isValid ? saved : [];
  } catch {
    return [];
  }
}

/** Guarda as respostas só neste navegador, na ordem dos cards. */
export function useStoredAnswers() {
  const [answers, setAnswers] = useState<Answer[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Sem armazenamento (aba anônima, por exemplo), o fluxo funciona igual.
    }
  }, [answers]);

  return [answers, setAnswers] as const;
}
