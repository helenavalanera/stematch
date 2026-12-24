/** Data de hoje em Brasília, no formato AAAA-MM-DD. */
export function todayInBrasilia(now = new Date()): string {
  return now.toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
}

/** Transforma "2027-01-12" em "12 de janeiro de 2027", sem mudar o dia pelo fuso. */
export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });
}
