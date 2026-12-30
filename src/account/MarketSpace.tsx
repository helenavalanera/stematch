import { PayChart } from '../components/PayChart.tsx';
import { careersOf } from '../data/careers.ts';
import { CIRCLES } from '../data/circles.ts';
import { MARKET, growthText } from '../data/market.ts';
import { formatMoney } from '../lib/money.ts';
import type { Profile } from './supabase.ts';

/** O mercado só das áreas dela: quem está lá, quanto ganha e os cargos. */
export function MarketSpace({ profile }: { profile: Profile }) {
  return (
    <>
      <div className="space-y-4">
        {profile.circles.map((id) => {
          const area = MARKET.areas[id];
          return (
            <section key={id} className="panel grid gap-x-12 gap-y-8 sm:p-8 xl:grid-cols-2">
              <div>
                <h2 className="text-3xl">{CIRCLES[id].area}</h2>
                <p className="mt-2 mb-6"><strong>{area.women.toLocaleString('pt-BR')} mulheres</strong> trabalham aqui, {area.womenShare} a cada 100 pessoas. {growthText(area)}.</p>
                <PayChart pay={area.womenPay} />
              </div>
              <div>
                <h3 className="text-2xl">Cargos para conhecer</h3>
                <ul className="mt-3 border-b border-marinho/25">
                  {careersOf(id).map((career) => (
                    <li key={career.id} className="flex flex-wrap items-center justify-between gap-x-5 border-t border-marinho/25 py-1.5">
                      <a href={`../carreiras/${career.id}/`} className="link">{career.title}</a>
                      <span>{formatMoney(career.salary.middle)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
      <a href="../perspectivas/" className="button mt-6">Abrir o mapa por estado</a>
    </>
  );
}
