// Direct links must also work on the first request, without a URL fragment.
const gamePages = ['/jeux', '/jeux/emporium', '/jeux/emporium/coop', '/jeux/handpan', '/jeux/chrono']

const talentBook = '/jeux/emporium/talents'

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Keep the catalogue, language preferences and shared game links on one URL.
    return ['/game', '/games'].map(source => ({ source, destination: '/jeux', permanent: true }))
  },
  async rewrites() {
    return {
      // Static Pollen takes priority over the previous Next home pages.
      // Other language editions and all existing inner pages stay addressable.
      beforeFiles: [
        ...['/', '/fr', '/en', '/es'].map(source => ({ source, destination: '/pollen.html' })),
        { source: '/handpan', destination: '/handpan/index.html' },
      ],
      // Keep old bookmarks, assets and API paths under /jeu/.
      afterFiles: [
        { source: talentBook, destination: '/jeu/royaume/talents.html' },
        ...[...gamePages, '/jeu'].map(source => ({ source, destination: '/jeu/index.html' })),
      ],
      fallback: [],
    }
  },
  async headers() {
    const playerWorker = {
      source: '/handpan/sw.js',
      headers: [
        { key: 'Service-Worker-Allowed', value: '/handpan' },
        { key: 'Cache-Control', value: 'no-cache' },
      ],
    }
    const games = [...gamePages, talentBook, '/jeu/:path*'].map(source => ({
      source,
      headers: [
        { key: 'Referrer-Policy', value: 'same-origin' },
        { key: 'Content-Security-Policy', value: "base-uri 'none'; connect-src 'self'; frame-src 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
      ],
    }))
    return [playerWorker, ...games]
  },
}

export default nextConfig
