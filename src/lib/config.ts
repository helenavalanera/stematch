export const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL ?? '';
export const SUPABASE_KEY: string = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '';

/** Sem a configuração do Supabase, o site esconde tudo o que depende de cadastro. */
export const isAccountEnabled = SUPABASE_URL !== '' && SUPABASE_KEY !== '';
