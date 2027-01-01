import { defineConfig } from 'vite'
import netlify from '@netlify/vite-plugin'
import react from '@vitejs/plugin-react'

// Só o que o site usa do Netlify: funções, dados do painel, cabeçalhos e redirecionamentos.
const desligado = { enabled: false }

export default defineConfig({
  plugins: [
    react(),
    netlify({
      aiGateway: desligado,
      database: desligado,
      edgeFunctions: desligado,
      geolocation: desligado,
      images: desligado,
    }),
  ],
})
