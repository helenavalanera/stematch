import type { Session, User } from '@supabase/supabase-js';
import { useCallback, useEffect, useState } from 'react';
import { Avatar } from '../components/Avatar.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { CIRCLES } from '../data/circles.ts';
import { MOMENTS } from '../data/profileOptions.ts';
import { AuthForm } from './AuthForm.tsx';
import { Highlights } from './Highlights.tsx';
import { JobSearch } from './JobSearch.tsx';
import { NewPasswordForm } from './NewPasswordForm.tsx';
import { Opportunities } from './Opportunities.tsx';
import { People } from './People.tsx';
import { ProfileForm } from './ProfileForm.tsx';
import { PROFILE_COLUMNS, isRecoveryLink, supabase, type Profile } from './supabase.ts';

export function Account() {
  const [session, setSession] = useState<Session | null>();
  const [isRecovering, setIsRecovering] = useState(isRecoveryLink);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, current) => setSession(current));
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <PageHeader title="Meu perfil" />;

  if (!session || isRecovering) {
    return (
      <>
        <PageHeader title="Entre no portal">
          <p className="mt-6 max-w-[36rem] text-xl">Diga em que momento você está e veja vagas, bolsas e mulheres que vivem o mesmo.</p>
        </PageHeader>
        <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          {session ? <NewPasswordForm onDone={() => setIsRecovering(false)} /> : <AuthForm />}
        </main>
      </>
    );
  }
  return <Dashboard key={session.user.id} user={session.user} />;
}

function Dashboard({ user }: { user: User }) {
  const userId = user.id;
  const [profile, setProfile] = useState<Profile | null>();
  const [hasError, setHasError] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('profiles').select(PROFILE_COLUMNS).eq('id', userId).maybeSingle<Profile>();
    setHasError(error !== null);
    if (!error) setProfile(data);
    setIsEditing(false);
    window.scrollTo(0, 0);
  }, [userId]);

  useEffect(() => {
    void load();
  }, [load]);

  const edit = () => {
    setIsEditing(true);
    window.scrollTo(0, 0);
  };

  if (hasError) {
    return (
      <PageHeader title="Seu perfil não carregou">
        <button type="button" className="button mt-8" onClick={load}>Tentar de novo</button>
      </PageHeader>
    );
  }
  if (profile === undefined) return <PageHeader title="Meu perfil" />;

  if (!profile || isEditing) {
    return (
      <>
        <PageHeader title={profile ? 'Meu perfil' : 'Boas-vindas'} />
        <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <ProfileForm
            userId={userId}
            suggestedName={user.user_metadata.full_name ?? user.user_metadata.name}
            profile={profile}
            onSaved={load}
            onCancel={profile ? () => setIsEditing(false) : undefined}
          />
          <AccountActions />
        </main>
      </>
    );
  }

  return (
    <>
      <PageHeader title={`Olá, ${profile.name.split(' ')[0]}`}>
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
          <div className="relative">
            <Avatar name={profile.name} className="size-32 border-4 border-white text-5xl" />
            <div className="absolute -right-5 -bottom-2 flex" aria-hidden="true">
              {profile.circles.map((id) => (
                <img key={id} src={CIRCLES[id].portrait} alt="" className="-ml-5 size-12 max-w-none shrink-0 rounded-full border-2 border-rosa" />
              ))}
            </div>
          </div>
          <div>
            <p className="font-display text-xl font-semibold">{profile.circles.map((id) => CIRCLES[id].area).join(', ')}</p>
            <p>{MOMENTS[profile.moment]}.</p>
            <div className="flex flex-wrap gap-x-6">
              <button type="button" className="link" onClick={edit}>Editar perfil</button>
              <a href="../?sobre" className="link">Sobre o STEMatch</a>
            </div>
          </div>
        </div>
      </PageHeader>
      <main>
        <Highlights profile={profile} />
        <Opportunities profile={profile} />
        <JobSearch profile={profile} />
        <People profile={profile} onEdit={edit} />
        <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-10">
          <AccountActions />
        </div>
      </main>
    </>
  );
}

function AccountActions() {
  const [message, setMessage] = useState('');

  const deleteAccount = async () => {
    if (!window.confirm('Excluir a conta e o perfil? Não dá para desfazer.')) return;
    const { error } = await supabase.rpc('delete_my_account');
    if (error) setMessage('A conta não foi excluída. Tente de novo.');
    else await supabase.auth.signOut({ scope: 'local' });
  };

  return (
    <div className="mt-14 border-t-2 border-marinho pt-5">
      <div className="flex flex-wrap gap-x-8">
        <button type="button" className="link" onClick={() => supabase.auth.signOut({ scope: 'local' })}>Sair</button>
        <button type="button" className="link" onClick={deleteAccount}>Excluir minha conta</button>
      </div>
      {message && <p role="alert" className="font-semibold">{message}</p>}
    </div>
  );
}
