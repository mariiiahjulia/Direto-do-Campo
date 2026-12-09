import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Caminho absoluto: com './' os arquivos quebravam ao recarregar rotas como /produto/3
  base: '/',
  build: {
    outDir: 'dist'
  }
})
