import { createClient, type AuthError } from '@supabase/supabase-js';
import type { CircleId } from '../data/cards.ts';
import type { Kind } from '../data/opportunities.ts';
import type { Feeling, Moment } from '../data/profileOptions.ts';
import { SUPABASE_KEY, SUPABASE_URL, isAccountEnabled } from '../lib/config.ts';

export interface Profile {
  id: string;
  name: string;
  city: string;
  bio: string;
  circles: CircleId[];
  interests: string[];
  moment: Moment;
  feeling: Feeling | null;
  goals: Kind[];
  is_visible: boolean;
  /** Fica em outra tabela: o banco só entrega o de outra pessoa quando as duas aceitaram conversar. */
  contacts: { linkedin_url: string } | null;
}

export const PROFILE_COLUMNS = 'id, name, city, bio, circles, interests, moment, feeling, goals, is_visible, contacts(linkedin_url)';

// Lido antes de criar o cliente, que limpa o endereço assim que o processa.
const emailLink = new URLSearchParams(window.location.hash.slice(1));
export const isRecoveryLink = emailLink.get('type') === 'recovery';
export const isBrokenLink = emailLink.has('error');

/** Só é usado nas telas de conta, que não abrem quando o cadastro está desligado. */
export const supabase = createClient(
  isAccountEnabled ? SUPABASE_URL : 'http://localhost',
  isAccountEnabled ? SUPABASE_KEY : 'desligado',
);

const AUTH_MESSAGES: Record<string, string> = {
  invalid_credentials: 'E-mail ou senha não conferem.',
  email_not_confirmed: 'Confirme seu e-mail pelo link que enviamos antes de entrar. Ele pode estar na caixa de spam.',
  weak_password: 'Escolha uma senha mais forte, com pelo menos 8 caracteres.',
  same_password: 'A nova senha precisa ser diferente da atual.',
  email_address_invalid: 'Confira o e-mail: esse endereço não foi aceito.',
  over_email_send_rate_limit: 'Muitos e-mails enviados agora. Tente de novo em alguns minutos.',
  over_request_rate_limit: 'Muitas tentativas. Espere alguns minutos.',
};

export function authMessage(error: AuthError): string {
  return AUTH_MESSAGES[error.code ?? ''] ?? 'Não foi possível concluir. Verifique a conexão e tente de novo.';
}
