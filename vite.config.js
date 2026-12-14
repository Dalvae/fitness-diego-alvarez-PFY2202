import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react(), tailwindcss()],
  // en github pages la app queda en /fitness-diego-alvarez-PFY2202/
  base: command === 'build' || isPreview ? '/fitness-diego-alvarez-PFY2202/' : '/',
}))
