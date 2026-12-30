import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/songframe/',
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5196, strictPort: true, watch: { usePolling: true } },
  preview: { host: '127.0.0.1', port: 4196, strictPort: true },
})
