import { defineConfig, type Connect, type Plugin } from 'vite'
import tailwind from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// Two React landing pages, each with its own entry:
//   /lp1/ → lp1/index.html → src-lp1/main.tsx  (SRV Group of Institutions)
//   /lp2/ → lp2/index.html → src/main.tsx      (Sri Raam Vidyalaya Public School)
const landingPages = ['lp1', 'lp2']
const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// Let /lp1 and /lp2 (no trailing slash) work in the dev and preview servers too.
function landingPageRoutes(): Plugin {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    const [path, query] = (req.url ?? '').split('?')
    const name = path.replace(/\/+$/, '').slice(1)
    if (landingPages.includes(name)) req.url = `/${name}/index.html${query ? `?${query}` : ''}`
    next()
  }
  return {
    name: 'landing-page-routes',
    configureServer: (server) => { server.middlewares.use(rewrite) },
    configurePreviewServer: (server) => { server.middlewares.use(rewrite) },
  }
}

export default defineConfig({
  plugins: [landingPageRoutes(), tailwind()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        lp1: page('./lp1/index.html'),
        lp2: page('./lp2/index.html'),
      },
    },
  },
  esbuild: { jsx: 'automatic' },
})
