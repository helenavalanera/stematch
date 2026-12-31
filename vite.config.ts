import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { CAREERS } from './src/data/careers.ts';

export default defineConfig({
  // Caminhos relativos: o site funciona na raiz do domínio ou em uma subpasta.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: [
        'index.html',
        ...['carreiras', 'descobrir', 'dicionario', 'mapa', 'mulheres', 'perfil', 'perspectivas', 'pitch', 'privacidade', 'sobre', 'vagas'].map((page) => `${page}/index.html`),
        ...CAREERS.map(({ id }) => `carreiras/${id}/index.html`),
      ],
    },
  },
});
