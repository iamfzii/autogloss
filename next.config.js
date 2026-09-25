/** @type {import('next').NextConfig} */
const nextConfig = {
  // Use standalone output for Node.js deployment
  output: 'standalone',

  // Trailing slash for better compatibility
  trailingSlash: true,

  // Performance optimizations
  reactStrictMode: false,
  swcMinify: true,

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Image optimization
  images: {
    unoptimized: true, // Set to false if you want Next.js image optimization
  },

  // Optimize production bundle
  productionBrowserSourceMaps: false,

  // Optimize fonts
  optimizeFonts: true,

  // Power optimizations
  poweredByHeader: false,

  // One canonical host: send www.autogloss.pk to autogloss.pk (Search Console shows both indexed),
  // and 301 the renamed service pages so they keep their rankings
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.autogloss.pk' }],
        destination: 'https://autogloss.pk/:path*',
        permanent: true,
      },
      {
        source: '/services/general-service',
        destination: '/services/car-wash-lahore/',
        permanent: true,
      },
      {
        source: '/services/glass-coating',
        destination: '/services/compound-polish-lahore/',
        permanent: true,
      },
    ]
  },

  // Security + caching headers (moved here from next.config.mjs, which Next.js never loaded)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
}

module.exports = nextConfig

