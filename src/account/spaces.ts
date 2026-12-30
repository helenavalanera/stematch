/** Os espaços do menu lateral. O código também é o endereço: /perfil/#vagas */
export const SPACES = [
  { id: 'inicio', title: 'Meu match', short: 'Meu match', group: '', icon: 'M3 11 12 4l9 7M6 9v11h12V9' },
  { id: 'vagas', title: 'Vagas e bolsas', short: 'Vagas', group: 'Oportunidades', icon: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16' },
  { id: 'mercado', title: 'Mercado e salários', short: 'Mercado', group: 'Oportunidades', icon: 'M4 20h16M7 20v-6M12 20V5M17 20v-10' },
  { id: 'grupos', title: 'Grupos e eventos', short: 'Grupos', group: 'Comunidade', icon: 'M4 6h16v14H4zM4 11h16M9 3v5M15 3v5' },
  { id: 'pessoas', title: 'Minhas GirlMatches', short: 'GirlMatches', group: 'Comunidade', icon: 'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 20c0-4 3-6 7-6s7 2 7 6M16 4.500a4 4 0 0 1 0 7M18 14.500c2.500.800 4 2.600 4 5.500' },
  { id: 'perfil', title: 'Meu perfil', short: 'Perfil', group: 'Conta', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 3.500-6 8-6s8 2 8 6' },
] as const;

export type SpaceId = (typeof SPACES)[number]['id'];
