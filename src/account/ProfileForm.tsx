import { useState, type FormEvent } from 'react';
import { CARDS, INTERESTS, type CircleId } from '../data/cards.ts';
import { TIMELINE } from '../data/circles.ts';
import { KINDS, type Kind } from '../data/opportunities.ts';
import { FEELINGS, MOMENTS, type Feeling, type Moment } from '../data/profileOptions.ts';
import { findCircle } from '../lib/match.ts';
import { useStoredAnswers } from '../lib/useStoredAnswers.ts';
import { Chip } from '../components/Chip.tsx';
import { Checkbox, Field, Message, Select, TextArea } from './fields.tsx';
import type { Profile } from './supabase.ts';

const LINKEDIN_PATTERN = 'https://((www|br)\\.)?linkedin\\.com/in/[^\\/?#\\s]{3,100}/?';

export type ProfileData = Omit<Profile, 'id'>;

interface ProfileFormProps {
  /** Só neste navegador: some o que serve para conhecer pessoas. */
  isLocal?: boolean;
  /** Nome que veio do Google ou do LinkedIn, se ela entrou por lá. */
  suggestedName?: string;
  profile: Profile | null;
  /** Guarda o perfil e responde se deu certo. */
  onSave: (data: ProfileData) => Promise<boolean>;
  onCancel?: () => void;
}

export function ProfileForm({ isLocal, suggestedName, profile, onSave, onCancel }: ProfileFormProps) {
  const [{ answers, choice }] = useStoredAnswers();
  const [message, setMessage] = useState('');

  // No primeiro acesso, o perfil já vem com o resultado dos cards.
  const circleId = findCircle(answers, choice);
  const suggestedCircles = profile?.circles ?? (circleId ? [circleId] : []);
  const suggestedInterests =
    profile?.interests ?? CARDS.filter((_, index) => answers[index] === 'yes').map((card) => card.interest);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (field: string) => String(form.get(field) ?? '').trim();
    const circles = form.getAll('circles') as CircleId[];
    if (circles.length === 0) {
      setMessage('Escolha pelo menos uma área.');
      return;
    }

    const isSaved = await onSave({
      name: text('name'),
      city: text('city'),
      bio: text('bio'),
      circles,
      interests: form.getAll('interests').map(String),
      moment: text('moment') as Moment,
      feeling: (text('feeling') || null) as Feeling | null,
      goals: form.getAll('goals') as Kind[],
      is_visible: form.has('is_visible'),
      contacts: { linkedin_url: text('linkedin_url') },
    });
    if (isSaved) location.hash = 'inicio';
    else setMessage('O perfil não foi salvo. Confira os campos e tente de novo.');
  };

  return (
    <form onSubmit={submit} className="max-w-[44rem] space-y-7">
      <h2 className="text-4xl">{profile ? 'Editar perfil' : isLocal ? 'Conte o básico' : 'Monte seu perfil'}</h2>
      <Field label="Nome" name="name" defaultValue={profile?.name ?? suggestedName} autoComplete="name" minLength={2} maxLength={60} required />

      <Select label="Em que momento você está?" name="moment" options={MOMENTS} defaultValue={profile?.moment} required />
      <fieldset>
        <legend className="font-semibold">O que você procura?</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {(Object.keys(KINDS) as Kind[]).map((kind) => (
            <Chip key={kind} name="goals" value={kind} defaultChecked={profile?.goals.includes(kind)}>{KINDS[kind]}</Chip>
          ))}
        </div>
      </fieldset>
      <Field label="Cidade (opcional)" name="city" defaultValue={profile?.city} maxLength={60} />
      {!isLocal && <Select label="Qual frase parece mais com você? (opcional)" name="feeling" options={FEELINGS} defaultValue={profile?.feeling ?? undefined} />}

      <fieldset>
        <legend className="font-semibold">Suas áreas</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {TIMELINE.map((circle) => (
            <Chip key={circle.id} name="circles" value={circle.id} defaultChecked={suggestedCircles.includes(circle.id)}>
              {circle.area}
            </Chip>
          ))}
        </div>
      </fieldset>

      {!isLocal && (<>
      <fieldset>
        <legend className="font-semibold">Seus interesses</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {INTERESTS.map((interest) => (
            <Chip key={interest} name="interests" value={interest} defaultChecked={suggestedInterests.includes(interest)}>
              {interest}
            </Chip>
          ))}
        </div>
      </fieldset>

      <TextArea label="Uma frase sua (opcional)" name="bio" defaultValue={profile?.bio} maxLength={200} />
      <Field
        label="LinkedIn (opcional)"
        name="linkedin_url"
        type="url"
        defaultValue={profile?.contacts?.linkedin_url}
        pattern={LINKEDIN_PATTERN}
        title="Use o endereço completo, como https://www.linkedin.com/in/seu-nome"
        hint="Só aparece para quem você também quiser conhecer. Exemplo: https://www.linkedin.com/in/seu-nome"
      />

      <Checkbox name="is_visible" defaultChecked={profile?.is_visible ?? false}>
        <strong>Quero conhecer pessoas do meu círculo.</strong> Você aparece para elas com os dados acima, inclusive o
        momento e a frase, e elas aparecem para você. O LinkedIn só aparece se as duas quiserem. Seu e-mail nunca é mostrado.
      </Checkbox>
      </>)}

      {!profile && !isLocal && (
        <Checkbox required>
          Tenho 18 anos ou mais e concordo com a <a href="../privacidade/" className="underline">política de privacidade</a>.
        </Checkbox>
      )}

      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <button type="submit" className="button">{isLocal && !profile ? 'Abrir meu espaço' : 'Salvar perfil'}</button>
        {onCancel && <button type="button" className="link" onClick={onCancel}>Cancelar</button>}
      </div>
      <Message>{message}</Message>
    </form>
  );
}
