import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // When published under /gov-fashion-store/react/ on GitHub Pages:
  base: './',
  server: {
    fs: { allow: ['..'] }
  }
});
