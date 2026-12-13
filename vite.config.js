import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://matoy7.github.io/poly/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? '/poly/',
});
