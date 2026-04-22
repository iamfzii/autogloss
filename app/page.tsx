import type { Metadata } from 'next'
import HomeClient from '@/components/HomeClient'

export const metadata: Metadata = {
  title: 'AutoGloss - Premium Car Detailing Services in Lahore | Mobile Service',
  description: 'AutoGloss is the #1 rated mobile car detailing service in Lahore, Pakistan. Premium doorstep detailing packages: Basic Refresh (Rs. 2,999), Signature Detail (Rs. 5,999), Premium Detail (Rs. 8,999) & Ceramic Protection (Rs. 14,999+). Using Soft99, Meguiar\'s & Sonax products. Serving all Lahore — DHA, Gulberg, Johar Town, Model Town & more. ⭐ 4.9★ Rating | 500+ Happy Customers | 100% Satisfaction Guaranteed | Book: 0321-1193183',
  alternates: {
    canonical: 'https://autogloss.pk',
    languages: {
      'en-PK': 'https://autogloss.pk',
    },
  },
  openGraph: {
    title: 'AutoGloss - #1 Car Detailing in Lahore | Mobile Service | 4.9★ Rating',
    description: 'Premium car detailing at your doorstep — without premium prices. 4 packages from Rs. 2,999 to Rs. 18,999. Signature Detail (Rs. 5,999) most booked. Ceramic Protection with 1-year guarantee. Serving all Lahore. 500+ Happy Customers | Book Now!',
    url: 'https://autogloss.pk',
    images: [
      {
        url: '/images/autogloss.pk.jpg',
        width: 1200,
        height: 630,
        alt: 'AutoGloss Premium Car Detailing Services in Lahore',
      },
    ],
  },
}

// Server-rendered structured data — visible to all crawlers without JS execution
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'AutomotiveBusiness'],
  '@id': 'https://autogloss.pk/#business',
  name: 'AutoGloss Car Detailing',
  alternateName: ['AutoGloss', 'Auto Gloss Lahore', 'AutoGloss.pk'],
  description: 'AutoGloss is the #1 rated mobile car detailing service in Lahore, Pakistan. We offer 4 premium doorstep detailing packages from Rs. 2,999 to Rs. 18,999 using professional products from Soft99, Meguiar\'s, and Sonax. Serving DHA, Gulberg, Johar Town, Model Town, Bahria Town, and all major areas of Lahore.',
  image: ['https://autogloss.pk/images/autogloss.pk.jpg'],
  logo: 'https://autogloss.pk/images/logo-autogloss.pk.png',
  telephone: '+923211193183',
  email: 'info@autogloss.pk',
  url: 'https://autogloss.pk',
  priceRange: 'Rs. 2,999 - Rs. 18,999',
  currenciesAccepted: 'PKR',
  paymentAccepted: ['Cash', 'Bank Transfer', 'JazzCash', 'EasyPaisa', 'Credit Card', 'Debit Card'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mobile Doorstep Service - All Lahore',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    postalCode: '54000',
    addressCountry: 'PK',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 31.4697, longitude: 74.4084 },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '10:00', closes: '18:00' },
  ],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '500', bestRating: '5', worstRating: '1' },
  areaServed: [{ '@type': 'City', name: 'Lahore', containedInPlace: { '@type': 'State', name: 'Punjab' } }],
  serviceArea: [
    { '@type': 'Place', name: 'DHA Phase 1-9, Lahore' },
    { '@type': 'Place', name: 'Gulberg, Lahore' },
    { '@type': 'Place', name: 'Johar Town, Lahore' },
    { '@type': 'Place', name: 'Model Town, Lahore' },
    { '@type': 'Place', name: 'Bahria Town, Lahore' },
    { '@type': 'Place', name: 'Cantt, Lahore' },
    { '@type': 'Place', name: 'Garden Town, Lahore' },
    { '@type': 'Place', name: 'Faisal Town, Lahore' },
    { '@type': 'Place', name: 'Wapda Town, Lahore' },
    { '@type': 'Place', name: 'Cavalry Ground, Lahore' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Car Detailing Packages',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Basic Refresh', description: 'Exterior wash + wax, interior vacuum + wipe, tire shine, dashboard polish' }, price: '2999', priceCurrency: 'PKR' },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Signature Detail', description: 'Deep exterior wash, interior deep cleaning, engine bay cleaning, single-stage polish, tire + trim restoration' }, price: '5999', priceCurrency: 'PKR' },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Premium Detail', description: '2-3 step compound polish, swirl removal, interior shampoo, plastic restoration' }, price: '8999', priceCurrency: 'PKR' },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ceramic Protection', description: 'Full premium detailing, paint correction, 1-year ceramic coating, glass coating, hydrophobic finish' }, price: '14999', priceCurrency: 'PKR' },
    ],
  },
  sameAs: ['https://www.facebook.com/autogloss', 'https://www.instagram.com/autogloss', 'https://wa.me/923211193183'],
  slogan: '#1 Car Detailing in Lahore - Premium Detailing at Your Doorstep',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is the best car detailing service in Lahore?', acceptedAnswer: { '@type': 'Answer', text: 'AutoGloss is the #1 rated car detailing service in Lahore with 4.9★ rating and 500+ satisfied customers. We offer professional mobile car detailing services including deep cleaning, compound polish, interior cleaning, and paint correction across DHA, Gulberg, Johar Town, and all major areas of Lahore.' } },
    { '@type': 'Question', name: 'How long does a full car detailing take?', acceptedAnswer: { '@type': 'Answer', text: 'A complete car detailing typically takes 2-3 hours depending on the vehicle\'s condition and size. We never rush to ensure the best results.' } },
    { '@type': 'Question', name: 'Do you come to my location for car detailing in Lahore?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! AutoGloss is a 100% mobile doorstep service. We bring all equipment and professional products to your home or office anywhere in Lahore including DHA Phase 1-9, Gulberg, Johar Town, Model Town, Bahria Town, Cantt, Garden Town, Faisal Town, Wapda Town, and Cavalry Ground.' } },
    { '@type': 'Question', name: 'How much does car detailing cost in Lahore?', acceptedAnswer: { '@type': 'Answer', text: 'AutoGloss offers 4 packages: Basic Refresh (Rs. 2,999), Signature Detail (Rs. 5,999 - most booked), Premium Detail (Rs. 8,999), and Ceramic Protection (Rs. 14,999-18,999 with 1-year guarantee). Add-ons available: Headlight Restoration (Rs. 1,500), Seat Shampoo (Rs. 2,000), Engine Detailing (Rs. 1,500).' } },
    { '@type': 'Question', name: 'What payment methods do you accept?', acceptedAnswer: { '@type': 'Answer', text: 'We accept Cash, Bank Transfer, JazzCash, EasyPaisa, and all major credit/debit cards. Payment is due after service completion when you\'re 100% satisfied.' } },
    { '@type': 'Question', name: 'Is the car detailing service guaranteed?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely! AutoGloss offers 100% satisfaction guarantee on all services. If you\'re not completely satisfied with our work, we\'ll make it right or refund your money.' } },
    { '@type': 'Question', name: 'What products do you use for car detailing?', acceptedAnswer: { '@type': 'Answer', text: 'We use only world-class detailing products from Soft99 (Japan), Meguiar\'s (USA), and Sonax (Germany). These are professional-grade brands used by detailing experts worldwide. No cheap alternatives.' } },
    { '@type': 'Question', name: 'How do I book car detailing service in Lahore?', acceptedAnswer: { '@type': 'Answer', text: 'Book via WhatsApp at +92-321-1193183, call us directly, or use our online booking form. We provide instant confirmation and flexible scheduling.' } },
    { '@type': 'Question', name: 'What areas in Lahore do you serve?', acceptedAnswer: { '@type': 'Answer', text: 'AutoGloss provides mobile car detailing across all major areas including DHA Phase 1-9, Gulberg, Johar Town, Model Town, Bahria Town, Cantt, Garden Town, Faisal Town, Wapda Town, Cavalry Ground, and many more.' } },
  ]
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://autogloss.pk/#website',
  url: 'https://autogloss.pk',
  name: 'AutoGloss - Car Detailing Lahore',
  description: 'Premium Mobile Car Detailing Service in Lahore',
  publisher: { '@id': 'https://autogloss.pk/#business' },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: 'https://autogloss.pk/search?q={search_term_string}' },
    'query-input': 'required name=search_term_string'
  },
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

const reviewSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://autogloss.pk/#business',
  name: 'AutoGloss Car Detailing',
  review: [
    { '@type': 'Review', author: { '@type': 'Person', name: 'Ahmed Khan' }, reviewRating: { '@type': 'Rating', ratingValue: '5' }, reviewBody: 'AutoGloss transformed my 5-year-old car to look brand new. The attention to detail is incredible.' },
    { '@type': 'Review', author: { '@type': 'Person', name: 'Sara Ali' }, reviewRating: { '@type': 'Rating', ratingValue: '5' }, reviewBody: 'Professional service at a great price. The interior looks spotless and paint shine is amazing.' },
    { '@type': 'Review', author: { '@type': 'Person', name: 'Bilal Hassan' }, reviewRating: { '@type': 'Rating', ratingValue: '5' }, reviewBody: 'Best ceramic coating in Lahore. The team is punctual, professional, and delivers exceptional results.' },
    { '@type': 'Review', author: { '@type': 'Person', name: 'Fatima Malik' }, reviewRating: { '@type': 'Rating', ratingValue: '5' }, reviewBody: 'Absolutely worth every penny! My car\'s paint now shines like it just came from the showroom.' },
    { '@type': 'Review', author: { '@type': 'Person', name: 'Usman Tariq' }, reviewRating: { '@type': 'Rating', ratingValue: '5' }, reviewBody: 'Amazing paint correction work. They removed all the swirl marks and scratches. Highly recommended!' },
  ]
}

export default function HomePage() {
  return (
    <>
      {/* Server-rendered structured data — visible to ALL crawlers without JS execution */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <HomeClient />
    </>
  )
}
