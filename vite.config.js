import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

const apiDir = fileURLToPath(new URL('./api/', import.meta.url))

/**
 * In `npm run dev`, serves /api/<name> from api/<name>.js, the same files
 * Vercel deploys as serverless functions. Production does not use this.
 */
function localApi() {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      // Server-side variables (MONGODB_URI, ADMIN_*, JWT_SECRET) from .env, without the VITE_ prefix rule.
      Object.assign(process.env, loadEnv(server.config.mode, server.config.root, ''))

      server.middlewares.use('/api', async (req, res, next) => {
        const name = new URL(req.url, 'http://localhost').pathname.replace(/^\/+|\/+$/g, '')
        if (!/^[a-z-]+$/.test(name) || !existsSync(`${apiDir}${name}.js`)) return next()
        try {
          const mod = await server.ssrLoadModule(`/api/${name}.js`)
          await mod.default(req, res)
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localApi()],
})
