import type { Session } from '@supabase/supabase-js';
import { useCallback, useEffect, useState } from 'react';
import { JobList } from '../components/JobList.tsx';
import { News } from '../components/News.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { CIRCLES } from '../data/circles.ts';
import { AuthForm } from './AuthForm.tsx';
import { NewPasswordForm } from './NewPasswordForm.tsx';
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
        <PageHeader title="Guarde o seu círculo">
          <p className="mt-6 max-w-[36rem] text-xl">Com uma conta, você acompanha vagas da sua área e conhece mulheres com interesses parecidos.</p>
        </PageHeader>
        <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          {session ? <NewPasswordForm onDone={() => setIsRecovering(false)} /> : <AuthForm />}
        </main>
      </>
    );
  }
  return <Dashboard key={session.user.id} userId={session.user.id} />;
}

function Dashboard({ userId }: { userId: string }) {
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
          <ProfileForm userId={userId} profile={profile} onSaved={load} onCancel={profile ? () => setIsEditing(false) : undefined} />
          <AccountActions />
        </main>
      </>
    );
  }

  return (
    <>
      <PageHeader title={`Olá, ${profile.name.split(' ')[0]}`}>
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
          <div className="flex" aria-hidden="true">
            {profile.circles.map((id) => (
              <img key={id} src={CIRCLES[id].portrait} alt="" className="-mr-4 size-24 max-w-none shrink-0 rounded-full border-4 border-rosa" />
            ))}
          </div>
          <div>
            <p className="font-display text-xl font-semibold">{profile.circles.map((id) => CIRCLES[id].area).join(', ')}</p>
            <button type="button" className="link" onClick={edit}>Editar perfil</button>
          </div>
        </div>
      </PageHeader>
      <main>
        <People profile={profile} onEdit={edit} />
        <section className="bg-marinho px-5 py-16 text-white sm:px-10 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-[clamp(2.25rem,5vw,4.5rem)]">Vagas para você</h2>
            <JobList circleIds={profile.circles} />
          </div>
        </section>
        <News />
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
