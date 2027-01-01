import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset links relative, so the site works at
// https://<user>.github.io/<repo>/ and at /dashboard.html alike.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', sourcemap: false },
  test: { environment: 'node' }
});
