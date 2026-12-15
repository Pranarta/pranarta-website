/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [{ source: '/jeu', destination: '/jeu/index.html' }]
  },
  async redirects() {
    return [{ source: '/jeux', destination: '/jeu', permanent: false }]
  },
  async headers() {
    return [{
      source: '/jeu/:path*',
      headers: [
        { key: 'Referrer-Policy', value: 'same-origin' },
        { key: 'Content-Security-Policy', value: "base-uri 'none'; connect-src 'self'; frame-src 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
      ],
    }]
  },
}

export default nextConfig
