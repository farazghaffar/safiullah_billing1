import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Hosts such as GitHub Pages answer unknown paths with 404.html. Shipping a copy
// of the app there keeps clean addresses like /services loading on a refresh.
const spaFallback = (): Plugin => ({
  name: 'spa-404-fallback',
  apply: 'build',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const html = bundle['index.html'];
    if (html && html.type === 'asset') {
      this.emitFile({ type: 'asset', fileName: '404.html', source: html.source });
    }
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), spaFallback()],
  server: {
    port: 3000,
    open: false
  },
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-icons': ['lucide-react']
        }
      }
    }
  }
});
