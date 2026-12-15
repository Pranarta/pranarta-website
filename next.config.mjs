/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    // Both entry points serve the same document. Asset and API paths stay under /jeu/.
    return ['/jeux', '/jeu'].map(source => ({ source, destination: '/jeu/index.html' }))
  },
  async headers() {
    return ['/jeux', '/jeu/:path*'].map(source => ({
      source,
      headers: [
        { key: 'Referrer-Policy', value: 'same-origin' },
        { key: 'Content-Security-Policy', value: "base-uri 'none'; connect-src 'self'; frame-src 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
      ],
    }))
  },
}

export default nextConfig
