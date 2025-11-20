import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  publicDir: 'public', // Ensure files in /public are copied to build output
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Copy sitemap.xml and robots.txt to root of dist
    rollupOptions: {
      input: {
        main: './index.html',
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
