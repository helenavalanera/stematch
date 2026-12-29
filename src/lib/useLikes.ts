import { useState } from 'react';

const KEY = 'stematch-likes';

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

/** Curtidas guardadas só neste navegador: ninguém mais vê, por isso não há contagem. */
export function useLikes() {
  const [likes, setLikes] = useState(read);

  const toggle = (id: string) => {
    const next = likes.includes(id) ? likes.filter((like) => like !== id) : [...likes, id];
    setLikes(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Sem armazenamento, a curtida vale só até fechar a página.
    }
  };

  return { isLiked: (id: string) => likes.includes(id), toggle };
}
