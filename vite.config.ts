import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copy, portrait } from './src/data/site'

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'site-metadata',
    transformIndexHtml(html) {
      return html.replace('%title%', copy.zh.name)
        .replace('%description%', copy.zh.subtitle)
        .replace('%portrait%', portrait)
    },
  }],
})
