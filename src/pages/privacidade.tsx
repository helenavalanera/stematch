import { Footer } from '../components/Footer.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { isAccountEnabled } from '../lib/config.ts';
import { renderPage } from '../lib/renderPage.tsx';

renderPage(
  <>
    <PageHeader title="Privacidade">
      <p className="mt-6 text-xl">Atualizada em 30 de dezembro de 2026.</p>
    </PageHeader>
    <main>
      <div className="mx-auto max-w-[46rem] space-y-5 px-5 py-14 sm:py-20 [&_h2]:pt-7 [&_h2]:text-3xl [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      <p>O STEMatch é um projeto individual de Helena de Oliveira Valanera, criado para um hackathon. Você pode usar os cards, as vagas, o mapa, as carreiras e as comunidades sem criar conta.</p>

      <h2>Sem conta</h2>
      <p>Suas respostas aos cards, as curtidas e o estado que você escolhe ficam só no seu navegador. O mesmo vale para o espaço montado sem conta: nada é enviado, e você pode apagar tudo na aba "Meu perfil". O STEMatch não usa cookies de publicidade nem ferramentas de rastreamento.</p>

      <h2>Quando você sugere uma mulher</h2>
      <p>Guardamos o nome, o link público e o motivo que você escreveu, sem registrar quem enviou. Só a pessoa responsável pelo projeto lê. Sugira apenas figuras públicas.{!isAccountEnabled && ' Enquanto o cadastro não abre, a sugestão vai para a página do projeto no GitHub, que é pública e mostra a sua conta de lá.'}</p>

      <h2>Com conta</h2>
      <p>Com o seu consentimento, guardamos:</p>
      <ul>
        <li>e-mail e senha, para você entrar. A senha vira um código irreversível, e ninguém do projeto consegue lê-la;</li>
        <li>nome, e-mail e foto que o Google ou o LinkedIn enviam, se você entrar por um deles. A foto não aparece no site;</li>
        <li>nome, círculos, interesses e o seu momento de carreira, para montar o perfil e escolher oportunidades;</li>
        <li>o que você procura, cidade, como você se sente sobre a mudança, uma frase sua e LinkedIn, somente se você preencher.</li>
      </ul>
      <p>Usamos esses dados apenas para fazer o perfil funcionar. Não vendemos nem repassamos para empresas ou recrutadores.</p>

      <h2>Quem vê o seu perfil</h2>
      <p>Ele começa oculto. Se você escolher aparecer, só veem o seu perfil pessoas com conta, do mesmo círculo, que também escolheram aparecer. Elas veem tudo o que você preencheu, inclusive o momento e como você se sente, menos o LinkedIn e o e-mail. Você pode voltar a ficar oculta quando quiser.</p>

      <h2>Quando duas pessoas querem conversar</h2>
      <p>Guardamos o seu convite. O LinkedIn de cada uma só aparece quando as duas pedem para conversar, e some se uma delas desfizer. O e-mail nunca é mostrado.</p>

      <h2>Denúncias</h2>
      <p>Ao denunciar alguém, vocês deixam de se ver. A pessoa responsável pelo projeto lê o motivo e pode suspender o perfil. Quem foi denunciada não recebe aviso.</p>

      <h2>Onde ficam os dados</h2>
      <p>O site fica na HostGator. Contas e perfis ficam no Supabase, serviço de banco de dados que pode guardar informações fora do Brasil.</p>

      <h2>Seus direitos</h2>
      <p>Você pode ver, corrigir e apagar seus dados na página do perfil. "Excluir minha conta" apaga na hora a conta, o perfil, o contato, os convites e as denúncias ligadas a ela. Cópias de segurança do Supabase podem levar mais algum tempo para expirar.</p>
      <p>Para dúvidas, abra uma questão na <a className="underline" href="https://github.com/helenavalanera/stematch/issues">página do projeto no GitHub</a>. Ela é pública: não escreva dados pessoais lá.</p>
      </div>
    </main>
    <Footer root="../" />
  </>,
);
