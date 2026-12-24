export const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL ?? '';
export const SUPABASE_KEY: string = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '';

/** Sem a configuração do Supabase, o site esconde tudo o que depende de cadastro. */
export const isAccountEnabled = SUPABASE_URL !== '' && SUPABASE_KEY !== '';

/** Entradas já ativadas no painel do Supabase, separadas por vírgula: "google,linkedin_oidc". */
export const LOGIN_PROVIDERS: string[] = (import.meta.env.VITE_LOGIN_PROVIDERS ?? '').split(',').filter(Boolean);
