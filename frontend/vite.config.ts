import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    strictPort: false, // If port is in use, automatically try next available port
    open: true, // Automatically open browser
    // Proxy não é usado quando VITE_API_URL é uma URL completa (http://...)
    // Mantido para referência caso queira usar URLs relativas no futuro
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});
