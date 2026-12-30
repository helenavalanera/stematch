import { useState, type FormEvent } from 'react';
import { LOGIN_PROVIDERS } from '../lib/config.ts';
import { Field, Message } from './fields.tsx';
import { authMessage, isBrokenLink, supabase } from './supabase.ts';

type Mode = 'signUp' | 'signIn' | 'forgot';

const COPY: Record<Mode, { title: string; button: string }> = {
  signUp: { title: 'Criar conta', button: 'Criar conta' },
  signIn: { title: 'Entrar', button: 'Entrar' },
  forgot: { title: 'Recuperar senha', button: 'Enviar link' },
};

const PROVIDERS = [
  { id: 'google', label: 'Continuar com Google' },
  { id: 'linkedin_oidc', label: 'Continuar com LinkedIn' },
] as const;

/** Endereço desta página, para onde os links dos e-mails devem voltar. */
const pageUrl = () => window.location.origin + window.location.pathname;

export function AuthForm() {
  const [mode, setMode] = useState<Mode>(isBrokenLink ? 'signIn' : 'signUp');
  const [message, setMessage] = useState(isBrokenLink ? 'Esse link expirou ou já foi usado. Entre com a sua senha ou peça um novo em "Esqueci a senha".' : '');
  const [isSending, setIsSending] = useState(false);

  const changeMode = (next: Mode) => {
    setMode(next);
    setMessage('');
  };

  const signInWith = async (provider: (typeof PROVIDERS)[number]['id']) => {
    const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: pageUrl() } });
    if (error) setMessage(authMessage(error));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email')).trim();
    const password = String(form.get('password') ?? '');
    setIsSending(true);
    setMessage('');

    if (mode === 'signUp') {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: pageUrl() } });
      if (error) setMessage(authMessage(error));
      else if (!data.session) setMessage('Enviamos um link para confirmar a conta. Se não achar o e-mail, olhe a caixa de spam. Se você já tem cadastro, entre com a sua senha.');
    } else if (mode === 'signIn') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(authMessage(error));
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: pageUrl() });
      setMessage(error ? authMessage(error) : 'Se houver uma conta com esse e-mail, o link para trocar a senha chega em instantes. Olhe também a caixa de spam.');
    }
    setIsSending(false);
  };

  return (
    <form key={mode} onSubmit={submit} className="mx-auto max-w-[30rem] space-y-5">
      <h2 className="text-4xl">{COPY[mode].title}</h2>
      {mode !== 'forgot' && PROVIDERS.filter(({ id }) => LOGIN_PROVIDERS.includes(id)).map(({ id, label }) => (
        <button key={id} type="button" className="button button-light w-full" onClick={() => signInWith(id)}>{label}</button>
      ))}
      <Field label="E-mail" name="email" type="email" autoComplete="email" required />
      {mode !== 'forgot' && (
        <Field
          label="Senha"
          name="password"
          type="password"
          required
          minLength={mode === 'signUp' ? 8 : undefined}
          autoComplete={mode === 'signUp' ? 'new-password' : 'current-password'}
          hint={mode === 'signUp' ? 'Pelo menos 8 caracteres.' : undefined}
        />
      )}
      <button type="submit" className="button" disabled={isSending}>{COPY[mode].button}</button>
      <Message>{message}</Message>
      {mode === 'signUp' && (
        <p className="text-base">O STEMatch é para maiores de 18 anos. Veja a <a href="../privacidade/" className="underline">política de privacidade</a>.</p>
      )}
      <div className="flex flex-wrap gap-x-6">
        {mode !== 'signUp' && <button type="button" className="link" onClick={() => changeMode('signUp')}>Criar conta</button>}
        {mode !== 'signIn' && <button type="button" className="link" onClick={() => changeMode('signIn')}>Já tenho conta</button>}
        {mode !== 'forgot' && <button type="button" className="link" onClick={() => changeMode('forgot')}>Esqueci a senha</button>}
      </div>
    </form>
  );
}
