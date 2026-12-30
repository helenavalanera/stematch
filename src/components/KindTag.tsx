import type { Tag } from '../data/opportunities.ts';

// A cor ajuda a bater o olho, mas o nome vem sempre escrito: quem não distingue cores não perde nada.
const TAGS: Record<Tag, { label: string; color: string }> = {
  job: { label: 'Vaga', color: 'bg-[#bfdbfe]' },
  freelance: { label: 'Freela', color: 'bg-[#fed7aa]' },
  scholarship: { label: 'Bolsa', color: 'bg-[#bbf7d0]' },
  abroad: { label: 'Estudar fora', color: 'bg-[#ddd6fe]' },
  course: { label: 'Curso', color: 'bg-[#fde68a]' },
  mentoring: { label: 'Mentoria', color: 'bg-[#99f6e4]' },
  event: { label: 'Evento', color: 'bg-[#f5d0fe]' },
  project: { label: 'Projeto', color: 'bg-[#fca5a5]' },
};

export function KindTag({ tag }: { tag: Tag }) {
  const { label, color } = TAGS[tag];
  return <span className={`inline-block rounded-md px-2.5 py-0.5 text-base font-semibold text-marinho ${color}`}>{label}</span>;
}
