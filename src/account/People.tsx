import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ExternalLink } from '../components/ExternalLink.tsx';
import { KINDS } from '../data/opportunities.ts';
import { FEELINGS, MOMENTS } from '../data/profileOptions.ts';
import { compareProfiles } from '../lib/affinity.ts';
import { Message, TextArea } from './fields.tsx';
import { PROFILE_COLUMNS, supabase, type Profile } from './supabase.ts';

const MAX_PEOPLE = 60;

interface Invite {
  from_id: string;
  to_id: string;
}

interface PeopleProps {
  profile: Profile;
  onEdit: () => void;
}

export function People({ profile, onEdit }: PeopleProps) {
  const [people, setPeople] = useState<Profile[] | null>(null);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [message, setMessage] = useState('');

  // O banco já devolve só quem aceitou aparecer e está no mesmo círculo.
  // O LinkedIn de cada pessoa só vem quando as duas quiseram conversar.
  const load = useCallback(async () => {
    if (!profile.is_visible) return;
    const [found, sent] = await Promise.all([
      supabase.from('profiles').select(PROFILE_COLUMNS).neq('id', profile.id).limit(MAX_PEOPLE).returns<Profile[]>(),
      supabase.from('connections').select('from_id, to_id').returns<Invite[]>(),
    ]);
    if (found.error || sent.error) {
      setMessage('Não foi possível carregar as pessoas. Atualize a página para tentar de novo.');
      return;
    }
    const score = (person: Profile) => compareProfiles(profile, person).score;
    setInvites(sent.data);
    setPeople([...found.data].sort((a, b) => score(b) - score(a)));
  }, [profile]);

  useEffect(() => {
    void load();
  }, [load]);

  const invite = async (person: Profile) => {
    const { error } = await supabase.from('connections').insert({ to_id: person.id });
    setMessage(error ? 'O convite não foi enviado. Tente de novo.' : '');
    await load();
  };

  const cancel = async (person: Profile) => {
    const { error } = await supabase.from('connections').delete().eq('from_id', profile.id).eq('to_id', person.id);
    setMessage(error ? 'Não foi possível desfazer. Tente de novo.' : '');
    await load();
  };

  const removeReported = (id: string) => {
    setPeople((current) => current?.filter((person) => person.id !== id) ?? null);
    setMessage('Denúncia enviada. Vocês não aparecem mais uma para a outra.');
  };

  return (
    <section aria-labelledby="pessoas" className="bg-rosa px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="pessoas" className="max-w-[16ch] text-[clamp(2.25rem,5vw,4.5rem)]">Quem está no mesmo momento</h2>
        {profile.is_visible ? (
          <p className="mt-5 max-w-[36rem]">Mulheres do seu círculo, começando por quem tem mais em comum com você. O LinkedIn só aparece quando as duas querem conversar.</p>
        ) : (
          <div className="mt-5 max-w-[36rem] space-y-5">
            <p>Seu perfil está oculto. Para conhecer outras mulheres, você também precisa aparecer para elas.</p>
            <button type="button" className="button" onClick={onEdit}>Mudar no perfil</button>
          </div>
        )}
        {people?.length === 0 && (
          <p className="mt-5 max-w-[36rem]">
            Você é a primeira por aqui. Convide uma amiga para responder aos cards: quando ela entrar no mesmo círculo, vocês aparecem uma para a outra.
          </p>
        )}
        <Message>{message}</Message>
        {people && people.length > 0 && (
          <ul className="mt-6 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {people.map((person) => (
              <Person
                key={person.id}
                person={person}
                me={profile}
                wasInvited={invites.some((item) => item.to_id === person.id)}
                invitedMe={invites.some((item) => item.from_id === person.id)}
                onInvite={() => invite(person)}
                onCancel={() => cancel(person)}
                onReported={() => removeReported(person.id)}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

interface PersonProps {
  person: Profile;
  me: Profile;
  wasInvited: boolean;
  invitedMe: boolean;
  onInvite: () => void;
  onCancel: () => void;
  onReported: () => void;
}

function Person({ person, me, wasInvited, invitedMe, onInvite, onCancel, onReported }: PersonProps) {
  const common = compareProfiles(me, person);
  const tastes = [...common.goals.map((goal) => KINDS[goal]), ...common.interests];

  return (
    <li className="flex gap-5">
      <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-marinho font-display text-3xl font-bold text-rosa">
        {person.name.trim().charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0">
        <h3 className="text-2xl break-words">{person.name}</h3>
        {person.city && <p>{person.city}{common.sameCity && ', como você'}</p>}
        <p className={common.sameMoment ? 'mt-2 font-semibold' : 'mt-2'}>{MOMENTS[person.moment]}{common.sameMoment && ', como você'}.</p>
        {person.feeling && (
          <p className={common.sameFeeling ? 'font-semibold' : ''}>{FEELINGS[person.feeling]}{common.sameFeeling && ', como você'}.</p>
        )}
        {person.bio && <p className="mt-2 break-words">{person.bio}</p>}
        {tastes.length > 0 && <p className="mt-2">Em comum: {tastes.join(', ')}</p>}

        <div className="mt-3">
          {wasInvited && invitedMe && (
            <>
              <p className="font-semibold">Vocês duas querem conversar.</p>
              {person.contacts?.linkedin_url
                ? <ExternalLink href={person.contacts.linkedin_url}>Conversar no LinkedIn</ExternalLink>
                : <p>Ela ainda não informou o LinkedIn. {me.contacts?.linkedin_url ? 'Mas já pode ver o seu.' : 'Informe o seu no perfil para ela te achar.'}</p>}
            </>
          )}
          {wasInvited && !invitedMe && <p className="font-semibold">Convite enviado. Se ela também quiser, o contato aparece aqui.</p>}
          {!wasInvited && (
            <>
              {invitedMe && <p className="mb-2 font-semibold">Ela quer conversar com você.</p>}
              <button type="button" className="button" onClick={onInvite}>{invitedMe ? 'Aceitar' : 'Quero conversar'}</button>
            </>
          )}
          {wasInvited && <div><button type="button" className="link" onClick={onCancel}>Desfazer</button></div>}
        </div>
        <ReportForm person={person} onReported={onReported} />
      </div>
    </li>
  );
}

function ReportForm({ person, onReported }: { person: Profile; onReported: () => void }) {
  const [message, setMessage] = useState('');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const reason = String(new FormData(event.currentTarget).get('reason')).trim();
    const { error } = await supabase.from('reports').insert({ reported_id: person.id, reason });
    if (error) setMessage('A denúncia não foi enviada. Tente de novo.');
    else onReported();
  };

  return (
    <details className="text-base">
      <summary className="min-h-11 cursor-pointer py-2 underline">Denunciar ou bloquear {person.name}</summary>
      <form onSubmit={submit} className="space-y-3 pt-2">
        <TextArea label="O que aconteceu?" name="reason" minLength={5} maxLength={500} required />
        <button type="submit" className="button">Enviar denúncia</button>
        <Message>{message}</Message>
      </form>
    </details>
  );
}
