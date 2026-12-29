import type { Kind } from '../data/opportunities.ts';

// A cor ajuda a bater o olho, mas o nome vem sempre escrito: quem não distingue cores não perde nada.
const TAGS: Record<Kind, { label: string; color: string }> = {
  job: { label: 'Vaga', color: 'bg-[#bfdbfe]' },
  freelance: { label: 'Freela', color: 'bg-[#fed7aa]' },
  scholarship: { label: 'Bolsa', color: 'bg-[#bbf7d0]' },
  abroad: { label: 'Estudar fora', color: 'bg-[#ddd6fe]' },
  course: { label: 'Curso, mentoria ou evento', color: 'bg-rosa' },
};

export function KindTag({ kind }: { kind: Kind }) {
  const { label, color } = TAGS[kind];
  return <span className={`inline-block rounded-full px-3 py-0.5 text-base font-semibold text-marinho ${color}`}>{label}</span>;
}
