import { CareerPage } from '../components/CareerPage.tsx';
import { CAREERS } from '../data/careers.ts';
import { renderPage } from '../lib/renderPage.tsx';

// O nome do cargo está no endereço: /carreiras/engenheira-mecanica/
const career = CAREERS.find(({ id }) => window.location.pathname.includes(`/carreiras/${id}`));

renderPage(<CareerPage career={career ?? CAREERS[0]} />);
