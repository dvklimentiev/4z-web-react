import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

const legacySrc = fileURLToPath(new URL('./src/legacy', import.meta.url))

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@': legacySrc,
      Legacy: legacySrc,
      UI: `${legacySrc}/lib/views`,
      UIKit: `${legacySrc}/lib/views/shared`,
      Modules: `${legacySrc}/modules`,
      Core: `${legacySrc}/core`,
      Lib: `${legacySrc}/lib`,
      GRes: `${legacySrc}/gres/index.js`,
      Helpers: `${legacySrc}/helpers`,
    },
  },

  test: {
    globals: true,
    environment: 'node',
    exclude: ['node_modules/**', 'dist/**', 'src/legacy/**'],
  },
})
