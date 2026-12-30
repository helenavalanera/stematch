import { useState } from 'react';
import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { WomanItem } from '../components/WomanItem.tsx';
import { WOMEN } from '../data/women.ts';
import { pickWomen } from '../lib/pickWomen.ts';
import { ProfileForm, type ProfileData } from './ProfileForm.tsx';
import { Space } from './Space.tsx';
import type { Profile } from './supabase.ts';

const KEY = 'stematch-espaco';

function read(): Profile | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return Array.isArray(saved?.circles) && Array.isArray(saved.goals) ? saved : null;
  } catch {
    return null;
  }
}

/** O espaço dela sem conta: o perfil fica só neste navegador. É o que aparece enquanto o Supabase está desligado. */
export function LocalAccount() {
  const [profile, setProfile] = useState(read);

  const save = async (data: ProfileData) => {
    const next = { id: 'local', ...data };
    setProfile(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Sem armazenamento, o espaço vale até fechar a página.
    }
    return true;
  };

  const erase = () => {
    localStorage.removeItem(KEY);
    setProfile(null);
  };

  if (!profile) {
    return (
      <>
        <PageHeader title="Monte o seu espaço">
          <p className="mt-6 max-w-[38rem] text-xl">Responda quatro perguntas e veja notícias, vagas e grupos escolhidos para você. Não precisa de senha: tudo fica só neste navegador.</p>
        </PageHeader>
        <main className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
          <ProfileForm isLocal profile={null} onSave={save} />
        </main>
        <Footer root="../" />
      </>
    );
  }

  return (
    <Space profile={profile} people={<PublicWomen profile={profile} />}>
      <ProfileForm key={JSON.stringify(profile)} isLocal profile={profile} onSave={save} />
      <div className="mt-10 border-t-2 border-marinho/15 pt-4">
        <p>Seu perfil está só neste navegador.</p>
        <button type="button" className="link" onClick={erase}>Apagar meu espaço</button>
      </div>
    </Space>
  );
}

/** Enquanto não há contas, "Minhas GirlMatches" mostra figuras públicas da área dela. */
function PublicWomen({ profile }: { profile: Profile }) {
  const women = profile.circles.flatMap((id) => pickWomen(WOMEN, id, [], { amount: profile.circles.length > 1 ? 3 : 6 }));

  return (
    <>
      <p className="max-w-[40rem]">Mulheres da sua área para acompanhar. Conversar com outras usuárias do STEMatch ainda não está disponível: abre junto com o cadastro.</p>
      <ul className="mt-6 grid gap-4 xl:grid-cols-2">
        {women.map((woman) => (
          <li key={woman.name} className="panel"><ul><WomanItem woman={woman} heading="h3" /></ul></li>
        ))}
      </ul>
      <a href="../mulheres/" className="button mt-6">Ver todas as mulheres</a>
    </>
  );
}
