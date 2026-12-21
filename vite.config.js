import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/envantrack/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,json}'],
        navigateFallback: 'index.html'
      },
      manifest: {
        name: 'EnvanTrack - Kurumsal Envanter ve Bakım',
        short_name: 'EnvanTrack',
        description: 'Kurumsal envanter, varlık ve bakım yönetim sistemi',
        theme_color: '#12454c',
        background_color: '#f3f7f5',
        display: 'standalone',
        start_url: './',
        scope: './',
        orientation: 'portrait-primary',
        icons: [
          { src: './favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
        ]
      }
    })
  ],
  server: { host: '0.0.0.0', port: 5173 }
});
