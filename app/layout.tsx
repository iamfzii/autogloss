import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'

// Site-wide structured data, server-rendered on every page
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://autogloss.pk/#website',
  url: 'https://autogloss.pk',
  name: 'AutoGloss - Car Detailing Lahore',
  description: 'Premium Mobile Car Detailing Service in Lahore',
  publisher: { '@id': 'https://autogloss.pk/#business' },
  inLanguage: 'en-PK'
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://autogloss.pk/#organization',
  name: 'AutoGloss',
  alternateName: 'AutoGloss Car Detailing Lahore',
  url: 'https://autogloss.pk',
  logo: 'https://autogloss.pk/images/logo-autogloss.pk.png',
  description: 'Premium car detailing and maintenance services in Lahore, Pakistan.',
  address: { '@type': 'PostalAddress', streetAddress: 'Mobile Doorstep Service', addressLocality: 'Lahore', addressRegion: 'Punjab', addressCountry: 'PK' },
  contactPoint: { '@type': 'ContactPoint', telephone: '+92-321-1193183', contactType: 'customer service', areaServed: 'PK', availableLanguage: ['en', 'ur'] },
  sameAs: ['https://www.facebook.com/autogloss', 'https://www.instagram.com/autogloss', 'https://wa.me/923211193183'],
}

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
})

// Optimized: Reduced weights to only those actually used (removed 800)
const poppins = Poppins({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
})

export const metadata: Metadata = {
  metadataBase: new URL('https://autogloss.pk'),
  title: {
    default: 'AutoGloss - Premium Car Detailing Services in Lahore | Mobile Service',
    // Page titles already include the brand, so don't append it again
    template: '%s',
  },
  description: 'AutoGloss is the #1 rated mobile car detailing service in Lahore, Pakistan. Premium doorstep detailing packages: Basic Refresh (Rs. 2,999), Signature Detail (Rs. 5,999), Premium Detail (Rs. 8,999) & Ceramic Protection (Rs. 14,999+). Using Soft99, Meguiar\'s & Sonax products. Serving all Lahore — DHA, Gulberg, Johar Town, Model Town & more. ⭐ 4.9★ Rating | 500+ Happy Customers | 100% Satisfaction Guaranteed | Book: 0321-1193183',
  keywords: ['car detailing lahore', 'car detailing in lahore', 'best car detailing lahore', 'mobile car detailing lahore', 'car wash lahore', 'auto detailing pakistan', 'car detailing dha lahore', 'car detailing gulberg', 'car detailing johar town', 'interior car cleaning lahore', 'car deep wash lahore', 'car service lahore', 'ceramic coating lahore', 'paint correction lahore', 'compound polish lahore', 'headlight restoration lahore', 'engine bay detailing lahore', 'car interior cleaning lahore', 'professional car wash lahore', 'AutoGloss', 'car detailing near me', 'affordable car detailing lahore', 'luxury car detailing lahore', 'car detailing packages lahore', 'car polishing lahore'],
  authors: [{ name: 'AutoGloss' }],
  creator: 'AutoGloss',
  publisher: 'AutoGloss',
  category: 'Automotive Services',
  applicationName: 'AutoGloss Car Detailing',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://autogloss.pk',
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://autogloss.pk',
    siteName: 'AutoGloss Car Detailing Lahore',
    title: 'AutoGloss - #1 Car Detailing in Lahore | Mobile Service | 4.9★ Rating',
    description: 'Premium car detailing at your doorstep — without premium prices. 4 packages from Rs. 2,999 to Rs. 18,999. Signature Detail (Rs. 5,999) most booked. Ceramic Protection with 1-year guarantee. Serving all Lahore. 500+ Happy Customers | Book Now!',
    images: [
      {
        url: '/images/autogloss.pk.jpg',
        width: 1200,
        height: 630,
        alt: 'AutoGloss Premium Car Detailing Services in Lahore',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoGloss - Premium Car Detailing in Lahore',
    description: 'Premium mobile car detailing in Lahore. Packages from Rs. 2,999. Doorstep service across all Lahore. 4.9★ Rating | 500+ Customers',
    images: ['/images/autogloss.pk.jpg'],
    creator: '@AutoGlossPK',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your real Google Search Console verification code here
    // google: 'YOUR_REAL_GOOGLE_VERIFICATION_CODE',
  },
  icons: {
    icon: [
      { url: '/images/logo-autogloss.pk.png', sizes: 'any' },
    ],
    apple: [
      { url: '/images/logo-autogloss.pk.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  other: {
    'geo.region': 'PK-PB',
    'geo.placename': 'Lahore',
    'geo.position': '31.5204;74.3587',
    'ICBM': '31.5204, 74.3587',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Resource hints for faster external connections */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://api.whatsapp.com" />
      </head>
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}