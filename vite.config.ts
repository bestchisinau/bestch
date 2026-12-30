import { defineConfig, type Connect } from 'vite'
import react from '@vitejs/plugin-react'
// @ts-expect-error -- JS helper shared with the Vercel serverless function
import { resolveGoRedirect } from './api/_go-links.js'

const goRedirectMiddleware: Connect.NextHandleFunction = (req, res, next) => {
  const url = new URL(req.url || '/', 'http://localhost')
  // Preserve the existing /go/rc SPA route (embedded Google Form).
  if (!url.pathname.startsWith('/go/') || /^\/go\/rc\/?$/i.test(url.pathname)) {
    next()
    return
  }

  const host = req.headers.host || 'localhost:5173'
  const origin = `http://${host}`
  const { location } = resolveGoRedirect(url.pathname, url.search, origin)

  res.statusCode = 302
  res.setHeader('Location', location)
  res.setHeader('Cache-Control', 'no-store, max-age=0')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  res.end()
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'bestch-go-redirects',
      configureServer(server) {
        server.middlewares.use(goRedirectMiddleware)
      },
      configurePreviewServer(server) {
        server.middlewares.use(goRedirectMiddleware)
      }
    }
  ]
})
