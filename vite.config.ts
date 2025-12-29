
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // GitHub Pages par deployment ke liye ye zaroori hai
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist'
  }
});
