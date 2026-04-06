import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages (project pages): `https://user.github.io/REPO/`
 * В CI задайте VITE_BASE=/REPO/ (workflow ниже подставляет имя репозитория).
 * Для корня user.github.io оставьте VITE_BASE не заданным или /.
 */
const base = process.env.VITE_BASE ?? '/'

export default defineConfig({
  plugins: [react()],
  base,
})
