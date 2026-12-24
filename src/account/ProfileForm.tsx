import { useState, type FormEvent } from 'react';
import { CARDS, type CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { findCircles } from '../lib/match.ts';
import { useStoredAnswers } from '../lib/useStoredAnswers.ts';
import { Chip } from '../components/Chip.tsx';
import { Checkbox, Field, Message, TextArea } from './fields.tsx';
import { supabase, type Profile } from './supabase.ts';

const LINKEDIN_PATTERN = 'https://((www|br)\\.)?linkedin\\.com/in/[^\\/?#\\s]{3,100}/?';

interface ProfileFormProps {
  userId: string;
  profile: Profile | null;
  onSaved: () => void;
  onCancel?: () => void;
}

export function ProfileForm({ userId, profile, onSaved, onCancel }: ProfileFormProps) {
  const [answers] = useStoredAnswers();
  const [message, setMessage] = useState('');

  // No primeiro acesso, o perfil já vem com o resultado dos cards.
  const suggestedCircles = profile?.circles ?? findCircles(answers);
  const suggestedInterests =
    profile?.interests ?? CARDS.filter((_, index) => answers[index] && answers[index] !== 'notyet').map((card) => card.interest);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (field: string) => String(form.get(field)).trim();
    const circles = form.getAll('circles') as CircleId[];
    if (circles.length === 0) {
      setMessage('Escolha pelo menos um círculo.');
      return;
    }

    const { error } = await supabase.from('profiles').upsert({
      id: userId,
      name: text('name'),
      city: text('city'),
      bio: text('bio'),
      linkedin_url: text('linkedin_url'),
      circles,
      interests: form.getAll('interests').map(String),
      is_visible: form.has('is_visible'),
    });
    if (error) setMessage('O perfil não foi salvo. Confira os campos e tente de novo.');
    else onSaved();
  };

  return (
    <form onSubmit={submit} className="max-w-[44rem] space-y-7">
      <h2 className="text-4xl">{profile ? 'Editar perfil' : 'Monte seu perfil'}</h2>
      <Field label="Nome" name="name" defaultValue={profile?.name} autoComplete="name" minLength={2} maxLength={60} required />

      <fieldset>
        <legend className="font-semibold">Seus círculos</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {TIMELINE.map((circle) => (
            <Chip key={circle.id} name="circles" value={circle.id} defaultChecked={suggestedCircles.includes(circle.id)}>
              {circle.area}
            </Chip>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-semibold">Seus interesses</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {CARDS.map(({ interest }) => (
            <Chip key={interest} name="interests" value={interest} defaultChecked={suggestedInterests.includes(interest)}>
              {interest}
            </Chip>
          ))}
        </div>
      </fieldset>

      <TextArea label="Uma frase sobre você (opcional)" name="bio" defaultValue={profile?.bio} maxLength={200} />
      <Field label="Cidade (opcional)" name="city" defaultValue={profile?.city} maxLength={60} />
      <Field
        label="LinkedIn (opcional)"
        name="linkedin_url"
        type="url"
        defaultValue={profile?.linkedin_url}
        pattern={LINKEDIN_PATTERN}
        title="Use o endereço completo, como https://www.linkedin.com/in/seu-nome"
        hint="É por ele que outras mulheres falam com você. Exemplo: https://www.linkedin.com/in/seu-nome"
      />

      <Checkbox name="is_visible" defaultChecked={profile?.is_visible ?? false}>
        <strong>Quero conhecer pessoas do meu círculo.</strong> Você aparece para elas com os dados acima, e elas
        aparecem para você. Seu e-mail nunca é mostrado.
      </Checkbox>

      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <button type="submit" className="button">Salvar perfil</button>
        {onCancel && <button type="button" className="link" onClick={onCancel}>Cancelar</button>}
      </div>
      <Message>{message}</Message>
    </form>
  );
}
