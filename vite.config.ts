
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Setting base to '/' allows deployment to the root domain (e.g., eashafernandes.github.io)
  base: '/',
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
  }
});
