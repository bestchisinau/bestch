// Vercel serverless catch-all: GET /api/go/<slug>[/<utm_content>]
// Rewritten from bestchisinau.md/go/<slug>[/<utm_content>] via vercel.json.
// Responds with HTTP 302 (never 301) and no-store so campaign destinations can
// change freely without stale browser caching and bots never index /go/* links.
import { resolveGoRedirect } from '../_go-links.js'

function getRequestOrigin(req) {
  const forwardedProto = req.headers?.['x-forwarded-proto']
  const forwardedHost = req.headers?.['x-forwarded-host']
  const host = (typeof forwardedHost === 'string' && forwardedHost.split(',')[0].trim()) || req.headers?.host
  if (!host) return undefined

  const proto =
    (typeof forwardedProto === 'string' && forwardedProto.split(',')[0].trim()) ||
    (host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https')
  return `${proto}://${host}`
}

export default function handler(req, res) {
  const method = (req.method || 'GET').toUpperCase()
  if (method !== 'GET' && method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    res.status(405).send('Method Not Allowed')
    return
  }

  const parsedUrl = new URL(req.url || '/', 'http://localhost')
  const origin = getRequestOrigin(req)
  const { location, matched, slug } = resolveGoRedirect(parsedUrl.pathname, parsedUrl.search, origin)

  if (!matched && slug) {
    console.warn(`[go] Unknown campaign slug "${slug}" — redirecting to home`)
  }

  res.setHeader('Location', location)
  res.setHeader('Cache-Control', 'no-store, max-age=0')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  res.statusCode = 302
  res.end()
}
