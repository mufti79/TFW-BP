import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/TFW-BP/',
  build: {
    outDir: 'dist',
  },
});