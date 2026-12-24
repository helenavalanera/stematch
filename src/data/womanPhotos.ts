const files = import.meta.glob<string>('../assets/mulheres/*.webp', { eager: true, import: 'default' });

/** Nome do arquivo, sem extensão, para o endereço final da imagem. */
export const WOMAN_PHOTOS: Record<string, string | undefined> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').at(-1)!.replace('.webp', ''), url]),
);
