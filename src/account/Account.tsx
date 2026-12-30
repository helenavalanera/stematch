import type { Session, User } from '@supabase/supabase-js';
import { useCallback, useEffect, useState } from 'react';
import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { AuthForm } from './AuthForm.tsx';
import { NewPasswordForm } from './NewPasswordForm.tsx';
import { People } from './People.tsx';
import { ProfileForm, type ProfileData } from './ProfileForm.tsx';
import { Space } from './Space.tsx';
import { PROFILE_COLUMNS, isRecoveryLink, supabase, type Profile } from './supabase.ts';

export function Account() {
  const [session, setSession] = useState<Session | null>();
  const [isRecovering, setIsRecovering] = useState(isRecoveryLink);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, current) => setSession(current));
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <PageHeader title="Meu espaço" />;

  if (!session || isRecovering) {
    return (
      <>
        <PageHeader title="Entre no seu espaço">
          <p className="mt-6 max-w-[36rem] text-xl">Notícias, vagas e grupos escolhidos para você, e mulheres que vivem o mesmo momento.</p>
        </PageHeader>
        <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          {session ? <NewPasswordForm onDone={() => setIsRecovering(false)} /> : <AuthForm />}
        </main>
        <Footer root="../" />
      </>
    );
  }
  return <Dashboard key={session.user.id} user={session.user} />;
}

function Dashboard({ user }: { user: User }) {
  const userId = user.id;
  const [profile, setProfile] = useState<Profile | null>();
  const [hasError, setHasError] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('profiles').select(PROFILE_COLUMNS).eq('id', userId).maybeSingle<Profile>();
    setHasError(error !== null);
    if (!error) setProfile(data);
  }, [userId]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = async ({ contacts, ...data }: ProfileData) => {
    const saved = await supabase.from('profiles').upsert({ id: userId, ...data });
    const { error } = saved.error
      ? saved
      : await supabase.from('contacts').upsert({ profile_id: userId, linkedin_url: contacts?.linkedin_url ?? '' });
    if (error) return false;
    await load();
    return true;
  };

  if (hasError) {
    return (
      <PageHeader title="Seu perfil não carregou">
        <button type="button" className="button mt-8" onClick={load}>Tentar de novo</button>
      </PageHeader>
    );
  }
  if (profile === undefined) return <PageHeader title="Meu espaço" />;

  if (!profile) {
    return (
      <>
        <PageHeader title="Boas-vindas" />
        <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <ProfileForm suggestedName={user.user_metadata.full_name ?? user.user_metadata.name} profile={null} onSave={save} />
          <AccountActions />
        </main>
        <Footer root="../" />
      </>
    );
  }

  return (
    <Space profile={profile} people={<People profile={profile} />}>
      {/* A chave refaz o formulário com o que foi salvo. */}
      <ProfileForm key={JSON.stringify(profile)} profile={profile} onSave={save} />
      <AccountActions />
    </Space>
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
