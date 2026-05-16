import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Actions から BASE_URL=/task-board/ を渡すことで
  // gh-pages のサブパス配信に対応。ローカルは '/' のまま。
  base: process.env.BASE_URL ?? '/',
})
