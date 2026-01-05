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
}

module.exports = nextConfig

