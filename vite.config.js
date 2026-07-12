import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: './' makes the build use relative asset paths so it works when
// GitHub Pages serves the app from https://<user>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
})
