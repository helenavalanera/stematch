import { useState, type FormEvent } from 'react';
import { Field, Message } from './fields.tsx';
import { authMessage, supabase } from './supabase.ts';

export function NewPasswordForm({ onDone }: { onDone: () => void }) {
  const [message, setMessage] = useState('');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get('password'));
    const { error } = await supabase.auth.updateUser({ password });
    if (error) setMessage(authMessage(error));
    else onDone();
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-[30rem] space-y-5">
      <h2 className="text-4xl">Escolha uma nova senha</h2>
      <Field label="Nova senha" name="password" type="password" autoComplete="new-password" minLength={8} required hint="Pelo menos 8 caracteres." />
      <button type="submit" className="button">Salvar senha</button>
      <Message>{message}</Message>
    </form>
  );
}
