import type { Metadata } from 'next'
import BasicRefreshClient from '@/components/BasicRefreshClient'

export const metadata: Metadata = {
  title: 'Basic Refresh - Rs. 2,999 | Quick Professional Car Wash - AutoGloss Lahore',
  description: 'AutoGloss Basic Refresh package in Lahore. Professional exterior wash + wax, interior vacuum + wipe, tire shine & dashboard polish. Only Rs. 2,999. Mobile doorstep service across all Lahore. Book now!',
  keywords: 'basic car wash lahore, car wash lahore price, affordable car detailing lahore, mobile car wash lahore, exterior car wash, interior vacuum lahore',
  alternates: {
    canonical: 'https://autogloss.pk/services/general-service',
  },
  openGraph: {
    title: 'Basic Refresh - Rs. 2,999 | AutoGloss Lahore',
    description: 'Quick professional car refresh at your doorstep. Exterior wash + wax, interior vacuum, tire shine & dashboard polish. Rs. 2,999.',
    url: 'https://autogloss.pk/services/general-service',
  },
}

export default function BasicRefreshPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Basic Refresh',
            description: 'Quick professional car refresh including exterior wash + wax, interior vacuum + wipe, tire shine, and dashboard polish. Mobile doorstep service in Lahore.',
            provider: {
              '@type': 'LocalBusiness',
              name: 'AutoGloss',
              '@id': 'https://autogloss.pk/#business',
            },
            areaServed: { '@type': 'City', name: 'Lahore' },
            offers: {
              '@type': 'Offer',
              price: '2999',
              priceCurrency: 'PKR',
              availability: 'https://schema.org/InStock',
            },
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://autogloss.pk' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://autogloss.pk/#services' },
              { '@type': 'ListItem', position: 3, name: 'Basic Refresh', item: 'https://autogloss.pk/services/general-service' },
            ],
          })
        }}
      />
      <BasicRefreshClient />
    </>
  )
}