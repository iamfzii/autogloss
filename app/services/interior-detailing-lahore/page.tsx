import type { Metadata } from 'next'
import GuidePage from '@/components/GuidePage'

const path = '/services/interior-detailing-lahore/'

export const metadata: Metadata = {
  title: 'Interior Car Detailing in Lahore at Home – From Rs. 2,999 | AutoGloss',
  description: 'Interior car detailing and cleaning at your doorstep in Lahore: vacuum, seat and carpet shampoo, dashboard and plastic restoration, leather conditioning. Packages from Rs. 2,999; seat shampoo add-on Rs. 2,000.',
  alternates: { canonical: `https://autogloss.pk${path}` },
  openGraph: {
    title: 'Interior Car Detailing in Lahore at Home',
    description: 'Seat & carpet shampoo, dashboard and plastic restoration, leather conditioning — at your doorstep in Lahore.',
    url: `https://autogloss.pk${path}`,
  },
}

export default function InteriorDetailingPage() {
  return (
    <GuidePage
      path={path}
      eyebrow="Interior Car Detailing in Lahore"
      title="Interior Car Detailing in Lahore — at Your Doorstep"
      updated="September 2026"
      quickAnswer="AutoGloss does interior car detailing at your home or office anywhere in Lahore. A basic interior vacuum and wipe is part of the Rs. 2,999 Basic Refresh; a full interior deep clean is part of the Rs. 5,999 Signature Detail; and seat and carpet shampoo with plastic restoration is included in the Rs. 8,999 Premium Detail. Seat shampoo is also available as a Rs. 2,000 add-on."
      keyFacts={[
        'Interior vacuum + wipe: in Basic Refresh (Rs. 2,999)',
        'Interior deep cleaning: in Signature Detail (Rs. 5,999)',
        'Seat + carpet shampoo: in Premium Detail (Rs. 8,999)',
        'Seat shampoo add-on: Rs. 2,000',
        'Done at your home or office in Lahore',
        'Pay after the service',
      ]}
      sections={[
        {
          heading: 'Interior detailing options and prices',
          blocks: [
            {
              type: 'table',
              head: ['Option', 'Price (PKR)', 'Interior work included'],
              rows: [
                ['Basic Refresh', 'Rs. 2,999', 'Interior vacuum + wipe, dashboard polish (plus exterior wash + wax, tire shine)'],
                ['Signature Detail', 'Rs. 5,999', 'Interior deep cleaning — vacuum, deep clean of seats and carpets, dashboard treatment, leather conditioning (plus full exterior detail)'],
                ['Premium Detail', 'Rs. 8,999', 'Interior shampoo of seats and carpets, plastic restoration (plus everything in Signature and a compound polish)'],
                ['Seat shampoo add-on', 'Rs. 2,000', 'Add seat shampoo to any package'],
              ],
            },
          ],
        },
        {
          heading: 'What interior car detailing covers',
          blocks: [
            {
              type: 'ul',
              items: [
                'Full vacuum of seats, carpets, mats and boot',
                'Seat and carpet shampoo to lift stains and odours (Premium Detail or add-on)',
                'Dashboard, console and door panel cleaning and treatment',
                'Plastic restoration for faded interior trim (Premium Detail)',
                'Leather conditioning for leather seats',
                'Door jambs and hidden spots',
              ],
            },
          ],
        },
        {
          heading: 'How the doorstep service works',
          blocks: [
            { type: 'p', text: 'Send your car model and area on WhatsApp, pick a date and time, and our team arrives with all equipment and professional products from Soft99, Meguiar’s and Sonax. We work at your home or office anywhere in Lahore, and you pay once you’re happy with the result.' },
          ],
        },
      ]}
      faqs={[
        { q: 'How much does interior car detailing cost in Lahore?', a: 'At AutoGloss, interior cleaning starts with the Rs. 2,999 Basic Refresh. A full interior deep clean is part of the Rs. 5,999 Signature Detail, and seat and carpet shampoo is included in the Rs. 8,999 Premium Detail or available as a Rs. 2,000 add-on.' },
        { q: 'Do you clean car seats and carpets at home?', a: 'Yes. AutoGloss shampoos seats and carpets at your home or office anywhere in Lahore as part of Premium Detail or as a Rs. 2,000 seat shampoo add-on.' },
        { q: 'Can you do only the interior of my car?', a: 'Message us on WhatsApp with your car model and what needs cleaning, and we will recommend the right option. Our packages combine interior and exterior work, and seat shampoo can be added to any package.' },
        { q: 'How long does interior detailing take?', a: 'Interior work is done within the package time: about 1–1.5 hours for Basic Refresh, 2–3 hours for Signature Detail and 3–4 hours for Premium Detail.' },
      ]}
      whatsappText="Hi AutoGloss! I'd like interior detailing for my car. My car and area in Lahore: "
      related={[
        { href: '/car-detailing-price-lahore/', label: 'Full price list' },
        { href: '/services/car-detailing/', label: 'Full car detailing' },
        { href: '/services/compound-polish-lahore/', label: 'Premium Detail' },
        { href: '/service-areas/', label: 'Areas we serve' },
      ]}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Interior Car Detailing',
          serviceType: 'Interior car detailing',
          provider: { '@id': 'https://autogloss.pk/#business' },
          areaServed: { '@type': 'City', name: 'Lahore' },
          offers: { '@type': 'AggregateOffer', lowPrice: '2000', highPrice: '8999', priceCurrency: 'PKR' },
        },
      ]}
    />
  )
}
