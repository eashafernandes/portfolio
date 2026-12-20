
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base works both on GitHub Pages subpaths (/portfolio/) and root domains
  base: './',
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
  }
});
