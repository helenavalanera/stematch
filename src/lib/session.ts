import { SUPABASE_URL, isAccountEnabled } from './config.ts';

/** Há uma sessão guardada neste navegador? Olha só o armazenamento, para a capa não carregar o Supabase. */
export function hasStoredSession(): boolean {
  if (!isAccountEnabled) return false;
  try {
    return localStorage.getItem(`sb-${new URL(SUPABASE_URL).hostname.split('.')[0]}-auth-token`) !== null;
  } catch {
    return false;
  }
}
