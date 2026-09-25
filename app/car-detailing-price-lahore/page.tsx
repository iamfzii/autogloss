import type { Metadata } from 'next'
import GuidePage from '@/components/GuidePage'

const path = '/car-detailing-price-lahore/'

export const metadata: Metadata = {
  title: 'Car Detailing Price in Lahore (2026) – Full Price List | AutoGloss',
  description: 'Car detailing prices in Lahore for 2026: car wash from Rs. 2,999, full detailing Rs. 5,999, compound polish Rs. 8,999, ceramic coating Rs. 14,999–18,999. Add-on prices, what affects cost, and doorstep service.',
  alternates: { canonical: `https://autogloss.pk${path}` },
  openGraph: {
    title: 'Car Detailing Price in Lahore (2026) – Full Price List',
    description: 'Car wash from Rs. 2,999 · Full detailing Rs. 5,999 · Compound polish Rs. 8,999 · Ceramic coating Rs. 14,999–18,999. Doorstep service across Lahore.',
    url: `https://autogloss.pk${path}`,
  },
}

export default function CarDetailingPricePage() {
  return (
    <GuidePage
      path={path}
      eyebrow="Car Detailing Price in Lahore"
      title="Car Detailing Price in Lahore (2026)"
      updated="September 2026"
      quickAnswer="At AutoGloss, car detailing in Lahore costs Rs. 2,999 for a wash-and-wax refresh, Rs. 5,999 for full interior and exterior detailing, Rs. 8,999 for detailing with a 2–3 step compound polish, and Rs. 14,999–18,999 for ceramic coating with a 1-year guarantee. All prices include doorstep service anywhere in Lahore, and you pay after the job is done."
      keyFacts={[
        'Car wash at home: Rs. 2,999',
        'Full car detailing: Rs. 5,999 (most booked)',
        'Compound polish detail: Rs. 8,999',
        'Ceramic coating: Rs. 14,999–18,999',
        'Doorstep service anywhere in Lahore',
        'Payment after the service (cash, bank transfer, JazzCash, EasyPaisa, cards)',
      ]}
      sections={[
        {
          heading: 'Car detailing price list',
          blocks: [
            {
              type: 'table',
              head: ['Package', 'Price (PKR)', 'What’s included', 'Time'],
              rows: [
                ['Basic Refresh (car wash)', 'Rs. 2,999', 'Exterior wash + wax, interior vacuum + wipe, tire shine, dashboard polish', '1–1.5 hours'],
                ['Signature Detail (full detailing)', 'Rs. 5,999', 'Deep exterior wash, interior deep cleaning, engine bay cleaning, single-stage polish, tire + trim restoration', '2–3 hours'],
                ['Premium Detail (compound polish)', 'Rs. 8,999', 'Everything in Signature + 2–3 step compound polish, swirl removal, interior shampoo (seats + carpets), plastic restoration', '3–4 hours'],
                ['Ceramic Protection (ceramic coating)', 'Rs. 14,999–18,999', 'Full premium detailing, complete paint correction, 1-year ceramic coating, glass coating, hydrophobic finish', '1–2 days'],
              ],
            },
            { type: 'p', text: 'Prices may vary with the size and condition of the vehicle. Ceramic Protection is quoted between Rs. 14,999 and Rs. 18,999 depending on vehicle type and paint condition.' },
          ],
        },
        {
          heading: 'Add-on prices',
          blocks: [
            {
              type: 'table',
              head: ['Add-on', 'Price (PKR)'],
              rows: [
                ['Headlight restoration', 'Rs. 1,500'],
                ['Seat shampoo', 'Rs. 2,000'],
                ['Engine detailing', 'Rs. 1,500'],
                ['Trim restoration', 'Rs. 1,500'],
                ['Glass coating', 'Rs. 2,000'],
                ['Any 2 add-ons (bundle)', 'Rs. 2,500'],
              ],
            },
          ],
        },
        {
          heading: 'What affects the cost of car detailing?',
          blocks: [
            {
              type: 'ul',
              items: [
                'Vehicle size — larger cars and SUVs take longer and use more product.',
                'Paint condition — heavy swirls and scratches need a multi-step compound polish instead of a single-stage polish.',
                'Interior condition — stained seats and carpets need shampooing (included in Premium Detail, or Rs. 2,000 as an add-on).',
                'Level of protection — ceramic coating adds paint correction plus a coating that lasts about a year.',
              ],
            },
          ],
        },
        {
          heading: 'Which package should you choose?',
          blocks: [
            {
              type: 'ul',
              items: [
                'Regular clean-up between details: Basic Refresh (Rs. 2,999).',
                'Car looks dull inside and out: Signature Detail (Rs. 5,999) — chosen by most customers.',
                'Visible swirl marks or faded paint: Premium Detail with compound polish (Rs. 8,999).',
                'New car, or you want protection that lasts: Ceramic Protection (Rs. 14,999–18,999).',
              ],
            },
          ],
        },
        {
          heading: 'Why the price includes doorstep service',
          blocks: [
            { type: 'p', text: 'AutoGloss is a 100% mobile car detailing service with no physical shop. We bring all equipment and professional products — Soft99 (Japan), Meguiar’s (USA) and Sonax (Germany) — to your home or office anywhere in Lahore, including DHA, Gulberg, Johar Town, Model Town, Bahria Town and Cantt.' },
          ],
        },
      ]}
      faqs={[
        { q: 'How much does car detailing cost in Lahore?', a: 'At AutoGloss, car detailing in Lahore costs Rs. 2,999 (Basic Refresh), Rs. 5,999 (Signature Detail), Rs. 8,999 (Premium Detail with compound polish) or Rs. 14,999–18,999 (Ceramic Protection). Doorstep service is included.' },
        { q: 'What is the price of a car wash at home in Lahore?', a: 'AutoGloss Basic Refresh — exterior wash and wax, interior vacuum and wipe, tire shine and dashboard polish — costs Rs. 2,999 at your home or office in Lahore.' },
        { q: 'What is the price of compound polish in Lahore?', a: 'A 2–3 step compound polish with swirl removal is part of the AutoGloss Premium Detail package at Rs. 8,999, which also includes full detailing, interior shampoo and plastic restoration.' },
        { q: 'How much is ceramic coating in Lahore?', a: 'AutoGloss Ceramic Protection costs Rs. 14,999–18,999 depending on vehicle type and condition. It includes full detailing, paint correction, a 1-year ceramic coating, glass coating and a 1-year shine guarantee.' },
        { q: 'Do I pay before or after the service?', a: 'You pay after the service is completed. AutoGloss accepts cash, bank transfer, JazzCash, EasyPaisa and credit/debit cards.' },
        { q: 'How long does car detailing take?', a: 'Basic Refresh takes 1–1.5 hours, Signature Detail 2–3 hours, Premium Detail 3–4 hours, and Ceramic Protection 1–2 days.' },
      ]}
      whatsappText="Hi AutoGloss! I saw your price list. I'd like to book. My car and area in Lahore: "
      related={[
        { href: '/services/car-wash-lahore/', label: 'Car wash at home' },
        { href: '/services/car-detailing/', label: 'Full car detailing' },
        { href: '/services/compound-polish-lahore/', label: 'Compound polish' },
        { href: '/services/ceramic-coating/', label: 'Ceramic coating' },
        { href: '/services/paint-correction-lahore/', label: 'Paint correction' },
        { href: '/services/interior-detailing-lahore/', label: 'Interior detailing' },
        { href: '/service-areas/', label: 'Areas we serve' },
      ]}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'OfferCatalog',
          name: 'AutoGloss car detailing prices in Lahore',
          itemListElement: [
            ['Basic Refresh', '2999'], ['Signature Detail', '5999'], ['Premium Detail', '8999'], ['Ceramic Protection', '14999'],
          ].map(([name, price]) => ({
            '@type': 'Offer',
            price,
            priceCurrency: 'PKR',
            itemOffered: { '@type': 'Service', name, provider: { '@id': 'https://autogloss.pk/#business' }, areaServed: 'Lahore' },
          })),
        },
      ]}
    />
  )
}
