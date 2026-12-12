import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { publishPages } from './publish-pages.mjs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'ivy-public-pages',
      apply: 'build',
      writeBundle({ dir }) {
        if (!dir) throw new Error('Missing output directory');
        publishPages(dir);
      },
    },
  ],
  build: {
    rollupOptions: { input: ['index.html', 'ivy-home.html', 'ivy-presentations.html'] },
  },
});
