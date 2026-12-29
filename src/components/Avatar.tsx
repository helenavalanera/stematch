/** Espaço da foto de perfil. Enquanto não há envio de imagem, mostra as iniciais. */
export function Avatar({ name, className = 'size-20 text-2xl' }: { name: string; className?: string }) {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-marinho font-display font-bold text-rosa ${className}`}>
      {picked.map((word) => [...word][0]).join('').toUpperCase()}
    </span>
  );
}
