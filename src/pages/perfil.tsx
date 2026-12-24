import { Account } from '../account/Account.tsx';
import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { isAccountEnabled } from '../lib/config.ts';
import { renderPage } from '../lib/renderPage.tsx';

renderPage(
  <>
    {isAccountEnabled ? (
      <Account />
    ) : (
      <main>
        <PageHeader title="O cadastro ainda não abriu">
          <p className="mt-6 text-xl">Você já pode responder aos cards, ver os trabalhos e conhecer as comunidades.</p>
        </PageHeader>
      </main>
    )}
    <Footer root="../" />
  </>,
);
