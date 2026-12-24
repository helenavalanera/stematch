import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Caminhos relativos: o site funciona na raiz do domínio ou em uma subpasta.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: ['index.html', 'mulheres/index.html', 'perfil/index.html', 'pitch/index.html', 'privacidade/index.html'],
    },
  },
});
