import { Explore } from '../components/Explore.tsx';
import { ExternalLink } from '../components/ExternalLink.tsx';
import { Footer } from '../components/Footer.tsx';
import { JoinInvite } from '../components/JoinInvite.tsx';
import { MarketMap } from '../components/MarketMap.tsx';
import { MarketTable } from '../components/MarketTable.tsx';
import { News } from '../components/News.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { PayChart } from '../components/PayChart.tsx';
import { TIMELINE } from '../data/circles.ts';
import { MARKET, growthText } from '../data/market.ts';
import { renderPage } from '../lib/renderPage.tsx';

const { brazil, areas } = MARKET;
const millions = (brazil.workers / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
const H2 = 'max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold';

renderPage(
  <>
    <PageHeader title="Perspectivas profissionais">
      <p className="mt-6 max-w-[38rem] text-xl">Use esta página para decidir com os pés no chão: onde há mais trabalho em STEM, quanto se ganha e onde a diferença entre mulheres e homens é maior.</p>
    </PageHeader>
    <main>
      <section className="bg-white px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Onde o mercado está aquecido</h2>
          <p className="mt-5 max-w-[40rem] text-xl">
            {millions} milhões de pessoas trabalham em STEM no Brasil. {growthText(brazil)}. Quanto mais escuro o estado, maior o peso dessas áreas no trabalho de lá. O mapa conta quem já trabalha, não as vagas abertas.
          </p>
          <MarketMap />
          <MarketTable />
        </div>
      </section>

      <section className="px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>O salário delas e o deles</h2>
          <p className="mt-5 max-w-[40rem] text-xl">A barra mostra a faixa do meio: um quarto das pessoas ganha menos do que o começo dela, e um quarto ganha mais do que o fim. O traço marca a mediana: metade ganha até ali.</p>
          <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 text-3xl">Cargos de nível superior</h3>
              <PayChart pay={brazil.higherPay!} />
            </div>
            <div>
              <h3 className="mb-3 text-3xl">Cargos técnicos</h3>
              <PayChart pay={brazil.technicalPay} />
            </div>
          </div>
          <p className="mt-10 max-w-[42rem]">A comparação junta funções, jornadas e tempos de carreira diferentes. Ela mostra o tamanho da distância, não a causa. Use a faixa para negociar: saber quanto se paga é o primeiro passo.</p>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Cada área por dentro</h2>
          <ul className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-2">
            {TIMELINE.map(({ id, area }) => (
              <li key={id} className="border-t-2 border-marinho pt-6">
                <h3 className="text-3xl sm:text-4xl">{area}</h3>
                <p className="mt-3">
                  {areas[id].workers.toLocaleString('pt-BR')} pessoas, <strong>{areas[id].womenShare} mulheres a cada 100</strong>. {growthText(areas[id])}.
                </p>
                <p className="mt-6 mb-1">Nível superior</p>
                <PayChart pay={areas[id].higherPay!} />
                <a href={`../carreiras/#${id}`} className="link mt-3">Ver carreiras em {area.toLowerCase()}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-6 lg:grid-cols-2">
          <h2 className={H2}>De onde vêm os números</h2>
          <div className="max-w-[40rem] space-y-4">
            <p>Calculamos em Python com os microdados da PNAD Contínua, do IBGE: a média de quatro trimestres, de outubro de 2025 a setembro de 2026, e o ano anterior para medir o crescimento. Os salários são os do trabalho principal, antes de descontos, a preços do 3º trimestre de 2026.</p>
            <p>Contamos profissionais e técnicas de ciências, engenharia, arquitetura, design e tecnologia da informação. Saúde e ensino ficam de fora. Exatas reúne física, química, geologia, matemática e estatística; banco de dados entra em computação.</p>
            <p>É uma pesquisa por amostra. Por isso, só mostramos salários com pelo menos 100 entrevistas de cada lado e avisamos quando a diferença cabe na margem de erro.</p>
            <p className="flex flex-wrap gap-x-7">
              <ExternalLink href="https://www.ibge.gov.br/estatisticas/sociais/trabalho/9173-pesquisa-nacional-por-amostra-de-domicilios-continua-trimestral.html">PNAD Contínua no IBGE</ExternalLink>
              <ExternalLink href="https://github.com/helenavalanera/stematch/tree/main/dados">Código em Python</ExternalLink>
            </p>
          </div>
        </div>
      </section>

      <News />
      <JoinInvite>Com o cadastro, você vê primeiro as vagas da sua área e recebe buscas prontas para a sua cidade.</JoinInvite>
      <Explore current="perspectivas/" />
    </main>
    <Footer root="../" />
  </>,
);
