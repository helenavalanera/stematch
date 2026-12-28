/** Ignora acentos e maiúsculas: "niede" encontra "Niède". */
export const simplify = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
