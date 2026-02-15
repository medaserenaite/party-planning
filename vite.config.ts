import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import netlifyPlugin from '@netlify/vite-plugin'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    netlifyPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'themes/**/*'],
      manifest: {
        name: 'Murder Mystery Party',
        short_name: 'Mystery Party',
        description: 'Create and manage immersive murder mystery party events',
        theme_color: '#1a1a2e',
        background_color: '#0f0f23',
        display: 'standalone',
        icons: [
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
    }),
  ],
})
