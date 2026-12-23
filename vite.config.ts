import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import sharp from 'sharp'
import { copy } from './src/data/site'
import { clockItems } from './src/data/clockItems'

const images = new Set(clockItems.flatMap(item => item.images))
const clockImage = (path: string) => sharp('public' + path).resize(512).png().toBuffer()

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'site-metadata',
    transformIndexHtml(html) {
      return html.replace('%title%', copy.zh.name).replace('%description%', copy.zh.subtitle)
    },
  }, {
    name: 'clock-images',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0]
        if (!path || !images.has(path)) return next()
        try {
          res.setHeader('Content-Type', 'image/png')
          res.end(await clockImage(path))
        } catch (error) { next(error) }
      })
    },
    async generateBundle() {
      await Promise.all([...images].map(async path => {
        this.emitFile({ type: 'asset', fileName: path.slice(1), source: await clockImage(path) })
      }))
    },
  }],
})
