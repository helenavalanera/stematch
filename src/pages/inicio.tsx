import App from '../App.tsx';
import { renderPage } from '../lib/renderPage.tsx';
import { hasStoredSession } from '../lib/session.ts';

// Quem já entrou vai direto para o espaço dela. "?site" e os links com âncora abrem a página inicial.
const wantsHome = new URLSearchParams(location.search).has('site') || location.hash !== '';

if (hasStoredSession() && !wantsHome) location.replace('./perfil/');
else renderPage(<App />);
