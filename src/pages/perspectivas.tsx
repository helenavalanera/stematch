import { ExternalLink } from '../components/ExternalLink.tsx';
import { Footer } from '../components/Footer.tsx';
import { Hiring } from '../components/Hiring.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { MarketMap } from '../components/MarketMap.tsx';
import { MarketTable } from '../components/MarketTable.tsx';
import { News } from '../components/News.tsx';
import { OpportunityList } from '../components/OpportunityList.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { PayChart } from '../components/PayChart.tsx';
import { PayMap } from '../components/PayMap.tsx';
import { TIMELINE } from '../data/circles.ts';
import { FORBES_2026, PROGRAMS } from '../data/companies.ts';
import { MARKET, growthText } from '../data/market.ts';
import { renderPage } from '../lib/renderPage.tsx';

const { brazil, areas } = MARKET;
const H2 = 'max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold';

/** Os atalhos do topo, na ordem da página. */
const SECTIONS = [
  { id: 'mercado', title: 'Onde está aquecido' },
  { id: 'contratacao', title: 'Quem está contratando' },
  { id: 'salarios', title: 'Salários no mapa' },
  { id: 'areas', title: 'Cada área' },
  { id: 'fontes', title: 'De onde vêm os números' },
];

renderPage(
  <>
    <PageHeader title="Mercado e salários">
      <p className="mt-6 max-w-[38rem] text-xl">Onde há mais trabalho em STEM, quem contrata e quanto as mulheres ganham. Leve estes números para a sua próxima entrevista.</p>
      <ul aria-label="Nesta página" className="mt-7 flex flex-wrap gap-2.5">
        {SECTIONS.map(({ id, title }) => (
          <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border-2 border-marinho px-5 font-semibold hover:bg-white">{title}</a></li>
        ))}
      </ul>
    </PageHeader>
    <main>
      <section id="mercado" className="bg-white px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Onde o mercado está aquecido</h2>
          <p className="mt-5 max-w-[40rem] text-xl">
            {brazil.women.toLocaleString('pt-BR')} mulheres já trabalham em STEM no Brasil. {growthText(brazil)}. Quanto mais escuro o estado, maior o peso dessas áreas no trabalho de lá. O mapa conta quem já trabalha, não as vagas abertas.
          </p>
          <MarketMap />
          <MarketTable />
        </div>
      </section>

      <section id="contratacao" className="px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Como está a contratação</h2>
          <p className="mt-5 max-w-[40rem] text-xl">Quantas pessoas foram contratadas para cada 100 que saíram do cargo, com carteira assinada, em 12 meses. Acima de 100, o cargo está crescendo.</p>
          <Hiring />
          <p className="mt-5 max-w-[44rem] text-base">Fonte: Portal Salário, com dados do Novo Caged, em 30/12/2026. O número junta homens e mulheres no país todo, e cada nome segue a ocupação mais próxima na fonte. Não encontramos esse dado para analista de dados.</p>

          <h2 className="mt-20 text-[clamp(2rem,4vw,3.5rem)] font-extrabold">Empresas para acompanhar</h2>
          <p className="mt-4 max-w-[40rem]">O IBGE e o Caged não divulgam o nome das empresas. Estas têm um programa para mulheres ou uma meta de contratação que conseguimos conferir.</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {PROGRAMS.map(({ name, text, source, url }) => (
              <li key={name} className="flex flex-col items-start rounded-3xl bg-white p-7">
                <h3 className="text-3xl">{name}</h3>
                <p className="mt-2 mb-3">{text}</p>
                <div className="mt-auto"><ExternalLink href={url}>{`Fonte: ${source}`}</ExternalLink></div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[46rem]"><strong>Na lista da Forbes das melhores empresas do mundo para mulheres, em 2026:</strong> {FORBES_2026.companies.join(', ')}. A posição é entre 400 empresas de todos os setores.</p>
          <ExternalLink href={FORBES_2026.url}>Ver a lista na Forbes</ExternalLink>

          <div className="mt-14 rounded-3xl bg-marinho p-7 text-white sm:p-10">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold">Vagas para começar</h2>
            <OpportunityList kind="job" circleIds={TIMELINE.map(({ id }) => id)} amount={3} />
            <a href="../vagas/" className="button button-light mt-9">Ver todas as vagas e bolsas</a>
          </div>
        </div>
      </section>

      <section id="salarios" className="bg-rosa px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Quanto elas ganham</h2>
          <p className="mt-5 max-w-[40rem] text-xl">Só cargos que costumam pedir faculdade. A diferença compara a mediana das mulheres com a dos homens e junta funções, jornadas e tempos de carreira: mostra a distância, não a causa.</p>
          <PayMap />
          <MarketTable />

          <h3 className="mt-16 text-[clamp(2rem,4vw,3.5rem)] font-extrabold">No Brasil todo</h3>
          <p className="mt-4 max-w-[40rem]">A barra mostra a faixa do meio: um quarto delas ganha menos do que o começo, e um quarto ganha mais do que o fim. O traço marca a mediana.</p>
          <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <h4 className="mb-3 font-display text-3xl font-bold">Cargos de nível superior</h4>
              <PayChart pay={brazil.womenPay} />
            </div>
            <div>
              <h4 className="mb-3 font-display text-3xl font-bold">Cargos técnicos</h4>
              <PayChart pay={brazil.womenTechnicalPay} />
            </div>
          </div>
          <p className="mt-10 max-w-[42rem]"><strong>Use a faixa para negociar.</strong> Se a oferta ficar abaixo do começo da barra, três em cada quatro mulheres ganham mais do que isso.</p>
        </div>
      </section>

      <section id="areas" className="bg-white px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Elas em cada área</h2>
          <p className="mt-5 max-w-[40rem] text-xl">Salários de cargos de nível superior.</p>
          <ul className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-2">
            {TIMELINE.map(({ id, area }) => (
              <li key={id} className="border-t-2 border-marinho pt-6">
                <h3 className="text-3xl sm:text-4xl">{area}</h3>
                <p className="mt-3 mb-6">
                  <strong>{areas[id].women.toLocaleString('pt-BR')} mulheres</strong> trabalham aqui, {areas[id].womenShare} a cada 100 pessoas. {growthText(areas[id])}.
                </p>
                <PayChart pay={areas[id].womenPay} />
                <a href={`../carreiras/#${id}`} className="link mt-3">Ver carreiras em {area.toLowerCase()}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="fontes" className="px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-6 lg:grid-cols-2">
          <h2 className={H2}>De onde vêm os números</h2>
          <div className="max-w-[40rem] space-y-4">
            <p>Calculamos em Python com os microdados da PNAD Contínua, do IBGE: a média de quatro trimestres, de outubro de 2025 a setembro de 2026, e o ano anterior para medir o crescimento. Os salários são os do trabalho principal, antes de descontos, a preços do 3º trimestre de 2026.</p>
            <p>Contamos profissionais e técnicas de ciências, engenharia, arquitetura, design e tecnologia da informação. Saúde e ensino ficam de fora. Exatas reúne física, química, geologia, matemática e estatística; banco de dados entra em computação.</p>
            <p>É uma pesquisa por amostra. Por isso, só mostramos salários com pelo menos 100 entrevistas, e a diferença só quando há 100 delas e 100 deles. Avisamos quando a mudança de um ano para o outro cabe na margem de erro.</p>
            <p className="flex flex-wrap gap-x-7">
              <ExternalLink href="https://www.ibge.gov.br/estatisticas/sociais/trabalho/9173-pesquisa-nacional-por-amostra-de-domicilios-continua-trimestral.html">PNAD Contínua no IBGE</ExternalLink>
              <ExternalLink href="https://github.com/helenavalanera/stematch/tree/main/dados">Código em Python</ExternalLink>
            </p>
          </div>
        </div>
      </section>

      <News />
      <JoinInvite>Você vê primeiro as vagas da sua área e recebe buscas prontas para a sua cidade.</JoinInvite>
    </main>
    <Footer root="../" />
  </>,
);
