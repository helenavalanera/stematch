import { useEffect, useState, type FormEvent } from 'react';
import { ExternalLink } from '../components/ExternalLink.tsx';
import { CIRCLES } from '../data/circles.ts';
import { Message, TextArea } from './fields.tsx';
import { PROFILE_COLUMNS, supabase, type Profile } from './supabase.ts';

const MAX_PEOPLE = 60;

interface PeopleProps {
  profile: Profile;
  onEdit: () => void;
}

export function People({ profile, onEdit }: PeopleProps) {
  const [people, setPeople] = useState<Profile[] | null>(null);
  const [message, setMessage] = useState('');

  // O banco já devolve só quem aceitou aparecer e está nos mesmos círculos.
  useEffect(() => {
    if (!profile.is_visible) return;
    supabase
      .from('profiles')
      .select(PROFILE_COLUMNS)
      .neq('id', profile.id)
      .limit(MAX_PEOPLE)
      .returns<Profile[]>()
      .then(({ data, error }) => {
        if (error) setMessage('Não foi possível carregar as pessoas. Atualize a página para tentar de novo.');
        else setPeople(sortByCommonInterests(data, profile));
      });
  }, [profile]);

  const removeReported = (id: string) => {
    setPeople((current) => current?.filter((person) => person.id !== id) ?? null);
    setMessage('Denúncia enviada. Vocês não aparecem mais uma para a outra.');
  };

  return (
    <section aria-labelledby="pessoas" className="bg-rosa-claro px-5 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="pessoas" className="text-[clamp(2.25rem,5vw,4.5rem)]">Pessoas do seu círculo</h2>
        {!profile.is_visible && (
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
              <Person key={person.id} person={person} me={profile} onReported={() => removeReported(person.id)} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function commonInterests(person: Profile, me: Profile) {
  return person.interests.filter((interest) => me.interests.includes(interest));
}

function sortByCommonInterests(people: Profile[], me: Profile) {
  return [...people].sort((a, b) => commonInterests(b, me).length - commonInterests(a, me).length);
}

function Person({ person, me, onReported }: { person: Profile; me: Profile; onReported: () => void }) {
  const inCommon = commonInterests(person, me);
  return (
    <li className="flex gap-5">
      <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-rosa font-display text-3xl font-bold">
        {person.name.trim().charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0">
        <h3 className="text-2xl break-words">{person.name}</h3>
        <p>
          {person.circles.map((id) => CIRCLES[id].area).join(', ')}
          {person.city && `. ${person.city}`}
        </p>
        {person.bio && <p className="mt-2 break-words">{person.bio}</p>}
        {inCommon.length > 0 && <p className="mt-2 font-semibold">Em comum: {inCommon.join(', ')}</p>}
        {person.linkedin_url && <ExternalLink href={person.linkedin_url}>Conversar no LinkedIn</ExternalLink>}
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
