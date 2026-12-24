/** Opções do perfil. Os códigos precisam ser os mesmos de supabase/schema.sql. */
export const MOMENTS = {
  first: 'Busco a primeira experiência',
  switch: 'Quero mudar de área',
  return: 'Estou voltando ao mercado',
  growing: 'Já atuo e quero crescer',
};

export const FEELINGS = {
  restart: 'Tenho medo de recomeçar',
  enough: 'Acho que ainda não sei o bastante',
  alone: 'Não conheço ninguém da área',
  excited: 'Estou animada, só falta direção',
};

export type Moment = keyof typeof MOMENTS;
export type Feeling = keyof typeof FEELINGS;
