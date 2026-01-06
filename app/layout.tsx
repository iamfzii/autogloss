import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'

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
    template: '%s | AutoGloss Car Detailing Lahore',
  },
  description: 'AutoGloss is the #1 rated car detailing service in Lahore, Pakistan. We offer premium mobile car detailing including 3-step car detailing (Rs. 5,000), compound polish (Rs. 3,500), paint correction, ceramic coating, interior cleaning & engine bay detailing. Serving DHA, Gulberg, Johar Town, Model Town & all major areas. ⭐ 4.9★ Rating | 500+ Happy Customers | 100% Satisfaction Guaranteed | Book Now: 0321-1193183',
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
    description: 'Transform your car with AutoGloss - Lahore\'s #1 rated mobile car detailing service. Professional 3-step detailing, compound polish, paint correction & interior cleaning. Serving DHA, Gulberg, Johar Town & all Lahore. Rs. 3,500-5,000 | 500+ Happy Customers | Book Now!',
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
    description: 'Expert car detailing services in Lahore. Mobile service across DHA, Gulberg, Johar Town & more. 4.9★ Rating | 500+ Customers',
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
    google: 'YOUR_GOOGLE_VERIFICATION_CODE',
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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Resource hints for faster external connections */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://api.whatsapp.com" />
      </head>
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}