import { useState, type FormEvent } from 'react';
import { Field, Message, TextArea } from '../account/fields.tsx';
import { isAccountEnabled } from '../lib/config.ts';

const NEW_ISSUE = 'https://github.com/helenavalanera/stematch/issues/new';

/** Sugestão de uma mulher para a lista. Sem o Supabase ligado, abre uma mensagem pronta no GitHub. */
export function SuggestWoman() {
  const [message, setMessage] = useState('');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { name, link, reason } = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!isAccountEnabled) {
      window.open(`${NEW_ISSUE}?${new URLSearchParams({ title: `Sugestão: ${name}`, body: `${reason}\n\n${link}` })}`, '_blank', 'noopener');
      setMessage('Abrimos o GitHub com o texto pronto. Falta confirmar o envio por lá.');
      return;
    }
    setMessage('Enviando…');
    const { supabase } = await import('../account/supabase.ts');
    const { error } = await supabase.from('suggestions').insert({ name, link, reason });
    if (error) {
      setMessage('Não foi possível enviar. Verifique a conexão e tente de novo.');
      return;
    }
    form.reset();
    setMessage('Recebemos a sua sugestão. Vamos conferir a fonte antes de incluir.');
  };

  return (
    <section id="sugerir" className="bg-white px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-8 lg:grid-cols-2">
        <div>
          <h2 className="max-w-[14ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold">Conhece alguém que devia estar aqui?</h2>
          <p className="mt-5 max-w-[32rem] text-xl">Conte quem é. Vale para figuras públicas de STEM, com um link que confirme o trabalho dela.</p>
        </div>
        <form onSubmit={submit} className="space-y-6">
          <Field label="Nome dela" name="name" minLength={3} maxLength={80} required />
          <Field label="Link público" name="link" type="url" pattern="https?://.+" maxLength={300} hint="Uma reportagem, um currículo ou uma página oficial. Não envie telefone nem e-mail." required />
          <TextArea label="Por que ela inspira?" name="reason" minLength={10} maxLength={500} required />
          {!isAccountEnabled && <p className="text-base">O envio é feito pelo GitHub: você precisa de uma conta lá, e a sugestão fica pública.</p>}
          <button type="submit" className="button">Enviar sugestão</button>
          <Message>{message}</Message>
        </form>
      </div>
    </section>
  );
}
