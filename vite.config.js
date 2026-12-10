import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const legacySrc = fileURLToPath(new URL('./src/legacy', import.meta.url))

export default defineConfig({
  plugins: [
    react({
      exclude: [/\/node_modules\//, /\/DatasetPDFDocument\.jsx$/],
    }),
    tailwindcss(),
  ],

  define: {
    'process.env.DRAGGABLE_DEBUG': 'false',
  },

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
})
