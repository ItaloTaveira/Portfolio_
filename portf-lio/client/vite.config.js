import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: { port: 5173 },
    // Em produção, usa VITE_BASE_PATH para páginas do GitHub
    base: env.VITE_BASE_PATH || '/',
  }
})
