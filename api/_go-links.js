// Centralized registry of short /go/<slug> campaign links for posters, QR codes,
// and social campaigns. Shared by both the Vercel serverless function
// (api/go/[...slug].js) and Vite dev/preview middleware (vite.config.ts).
//
// How to add a new campaign link:
//   'slug-name': {
//     destination: '/rube-goldberg', // internal path OR full https:// URL
//     utm_source: 'poster',
//     utm_medium: 'offline_qr',
//     utm_campaign: 'rube_goldberg_2026',
//     utm_content: 'optional_default'
//   }
//
// Dynamic placement tracking works automatically with a 2nd path segment:
//   bestchisinau.md/go/rg-afis/bl3  -> utm_content=bl3
//   bestchisinau.md/go/ig/story-rg  -> utm_content=story_rg
//
// Standard utm_* query params may also be appended to override defaults:
//   bestchisinau.md/go/rg-afis?utm_content=fcim_hallway

export const DEFAULT_ORIGIN = 'https://bestchisinau.md'

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term'
]

export const GO_LINKS = {
  // General posters & campaigns
  afis: {
    destination: '/',
    utm_source: 'poster',
    utm_medium: 'offline_qr',
    utm_campaign: 'general'
  },

  // Main events (shortlink + poster QR variants)
  rg: {
    destination: '/rube-goldberg',
    utm_source: 'shortlink',
    utm_medium: 'referral',
    utm_campaign: 'rube_goldberg_2026'
  },
  'rg-afis': {
    destination: '/rube-goldberg',
    utm_source: 'poster',
    utm_medium: 'offline_qr',
    utm_campaign: 'rube_goldberg_2026'
  },
  hackathon: {
    destination: '/hackathon',
    utm_source: 'shortlink',
    utm_medium: 'referral',
    utm_campaign: 'hackathon_2026'
  },
  'hackathon-afis': {
    destination: '/hackathon',
    utm_source: 'poster',
    utm_medium: 'offline_qr',
    utm_campaign: 'hackathon_2026'
  },
  curs: {
    destination: '/curs-de-vara',
    utm_source: 'shortlink',
    utm_medium: 'referral',
    utm_campaign: 'curs_sezonier_2026'
  },
  'curs-afis': {
    destination: '/curs-de-vara',
    utm_source: 'poster',
    utm_medium: 'offline_qr',
    utm_campaign: 'curs_sezonier_2026'
  },
  talks: {
    destination: '/best-talks',
    utm_source: 'shortlink',
    utm_medium: 'referral',
    utm_campaign: 'best_talks_2026'
  },
  'talks-afis': {
    destination: '/best-talks',
    utm_source: 'poster',
    utm_medium: 'offline_qr',
    utm_campaign: 'best_talks_2026'
  },
  recrutari: {
    destination: '/recrutari',
    utm_source: 'shortlink',
    utm_medium: 'referral',
    utm_campaign: 'recrutari_2026'
  },
  'recrutari-afis': {
    destination: '/recrutari',
    utm_source: 'poster',
    utm_medium: 'offline_qr',
    utm_campaign: 'recrutari_2026'
  },

  // Social media bio / channel links
  ig: {
    destination: '/',
    utm_source: 'instagram',
    utm_medium: 'social',
    utm_campaign: 'bio_link'
  },
  fb: {
    destination: '/',
    utm_source: 'facebook',
    utm_medium: 'social',
    utm_campaign: 'page_link'
  },
  li: {
    destination: '/',
    utm_source: 'linkedin',
    utm_medium: 'social',
    utm_campaign: 'page_link'
  },
  tt: {
    destination: '/',
    utm_source: 'tiktok',
    utm_medium: 'social',
    utm_campaign: 'bio_link'
  },
  yt: {
    destination: '/',
    utm_source: 'youtube',
    utm_medium: 'social',
    utm_campaign: 'channel_link'
  }
}

/**
 * Normalizes a UTM value or path slug segment so GA4 campaign reports stay clean:
 * lowercase, ASCII-safe [a-z0-9_-], max 100 chars.
 */
export function sanitizeToken(value) {
  if (typeof value !== 'string') return ''
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 100)
}

function resolveOrigin(reqOrigin) {
  if (typeof reqOrigin === 'string' && /^https?:\/\/[a-z0-9.-]+(:\d+)?$/i.test(reqOrigin)) {
    return reqOrigin
  }
  return DEFAULT_ORIGIN
}

/**
 * Resolves a /go/<slug>[/<content>] request into a redirect target URL with UTM tags.
 * Never creates an open redirect: destinations come strictly from GO_LINKS.
 *
 * @param {string} rawPath  pathname (e.g. "/go/rg-afis/bl3" or "/api/go/rg-afis/bl3")
 * @param {string} rawSearch query string with or without leading "?"
 * @param {string} [reqOrigin] request origin (e.g. "https://bestchisinau.md")
 * @returns {{ location: string, matched: boolean, slug: string }}
 */
export function resolveGoRedirect(rawPath, rawSearch = '', reqOrigin = DEFAULT_ORIGIN) {
  const origin = resolveOrigin(reqOrigin)
  const cleanPath = (rawPath || '')
    .replace(/^\/api\/go\/?/, '')
    .replace(/^\/go\/?/, '')
    .replace(/^\/+|\/+$/g, '')

  const segments = cleanPath ? cleanPath.split('/').filter(Boolean) : []
  const rawSlug = segments[0] ? segments[0].toLowerCase() : ''
  const rawContent = segments.slice(1).join('_')

  // Guard against malformed slugs or traversal attempts.
  if (!rawSlug || rawSlug.includes('..') || !/^[a-z0-9-]+$/i.test(rawSlug)) {
    return { location: `${origin}/`, matched: false, slug: rawSlug }
  }

  const entry = GO_LINKS[rawSlug]
  if (!entry) {
    return { location: `${origin}/`, matched: false, slug: rawSlug }
  }

  // Only allow relative paths starting with "/" (not "//") or explicit https:// URLs.
  let targetUrl
  if (entry.destination.startsWith('/') && !entry.destination.startsWith('//')) {
    targetUrl = new URL(entry.destination, origin)
  } else if (/^https:\/\//i.test(entry.destination)) {
    targetUrl = new URL(entry.destination)
  } else {
    return { location: `${origin}/`, matched: false, slug: rawSlug }
  }

  const incomingParams = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch.slice(1) : rawSearch)

  // Apply defaults from GO_LINKS first.
  for (const key of UTM_KEYS) {
    if (entry[key]) {
      const token = sanitizeToken(entry[key])
      if (token) targetUrl.searchParams.set(key, token)
    }
  }

  // Optional 2nd path segment fills utm_content (e.g. /go/rg-afis/bl3).
  if (rawContent) {
    const contentToken = sanitizeToken(rawContent)
    if (contentToken) targetUrl.searchParams.set('utm_content', contentToken)
  }

  // Allow explicit incoming query params (e.g. ?utm_content=fcim) to override defaults.
  for (const [key, value] of incomingParams.entries()) {
    const lowerKey = key.toLowerCase()
    if (UTM_KEYS.includes(lowerKey)) {
      const token = sanitizeToken(value)
      if (token) targetUrl.searchParams.set(lowerKey, token)
    } else if (!targetUrl.searchParams.has(key)) {
      targetUrl.searchParams.set(key, value)
    }
  }

  return { location: targetUrl.toString(), matched: true, slug: rawSlug }
}
