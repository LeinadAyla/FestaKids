import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { festaKidsImageOptimizer } from './vite-image-optimizer'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), festaKidsImageOptimizer()],
  server: {
    strictPort: true,
    proxy: {
      '/v1': {
        target: 'http://127.0.0.1:5000',
        rewrite: (path) => path.replace(/^\/v1/, '/api'),
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
      },
    },
  },
})
