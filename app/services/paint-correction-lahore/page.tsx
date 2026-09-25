import type { Metadata } from 'next'
import GuidePage from '@/components/GuidePage'

const path = '/services/paint-correction-lahore/'

export const metadata: Metadata = {
  title: 'Paint Correction in Lahore – Swirl & Scratch Removal at Home | AutoGloss',
  description: 'Car paint correction in Lahore at your doorstep: single-stage polish (Rs. 5,999), 2–3 step compound polish with swirl removal (Rs. 8,999), or full paint correction + ceramic coating (Rs. 14,999–18,999).',
  alternates: { canonical: `https://autogloss.pk${path}` },
  openGraph: {
    title: 'Paint Correction in Lahore – Swirl & Scratch Removal',
    description: 'Single-stage polish, 2–3 step compound polish, or full correction + ceramic coating — at your doorstep in Lahore.',
    url: `https://autogloss.pk${path}`,
  },
}

export default function PaintCorrectionPage() {
  return (
    <GuidePage
      path={path}
      eyebrow="Paint Correction in Lahore"
      title="Paint Correction in Lahore — Swirl & Scratch Removal at Your Doorstep"
      updated="September 2026"
      quickAnswer="Paint correction is machine polishing that removes a thin layer of clear coat to take out swirl marks, light scratches and dullness. AutoGloss offers three levels in Lahore: a single-stage shine-boost polish in Signature Detail (Rs. 5,999), a 2–3 step compound polish with swirl removal in Premium Detail (Rs. 8,999), and complete paint correction followed by a 1-year ceramic coating in Ceramic Protection (Rs. 14,999–18,999)."
      keyFacts={[
        'Light gloss boost: single-stage polish — Rs. 5,999',
        'Swirl removal: 2–3 step compound polish — Rs. 8,999',
        'Full correction + ceramic coating — Rs. 14,999–18,999',
        'Done at your home or office in Lahore',
        'Meguiar’s, Sonax and Soft99 products',
        'Pay after the service',
      ]}
      sections={[
        {
          heading: 'Paint correction levels and prices',
          blocks: [
            {
              type: 'table',
              head: ['Level', 'Package', 'Price (PKR)', 'Best for'],
              rows: [
                ['Single-stage polish', 'Signature Detail', 'Rs. 5,999', 'Restoring gloss and removing very light swirls'],
                ['2–3 step compound polish', 'Premium Detail', 'Rs. 8,999', 'Visible swirl marks, light scratches, faded or dull paint'],
                ['Complete paint correction + ceramic coating', 'Ceramic Protection', 'Rs. 14,999–18,999', 'Correcting the paint and then protecting it for about a year'],
              ],
            },
          ],
        },
        {
          heading: 'Paint correction vs compound polish vs ceramic coating',
          blocks: [
            { type: 'p', text: 'Compound polish is one method of paint correction: an abrasive compound cuts away swirls and scratches, then finer polishes restore gloss. Ceramic coating is different — it does not remove defects, it protects the paint after correction. That is why the AutoGloss Ceramic Protection package always starts with paint correction before the coating is applied.' },
          ],
        },
        {
          heading: 'What paint correction can and can’t fix',
          blocks: [
            {
              type: 'ul',
              items: [
                'Removes: swirl marks from car washes, light scratches, oxidation, water spots and dullness.',
                'Reduces: moderate scratches that have not gone through the clear coat.',
                'Cannot remove: deep scratches that go through to the primer or metal — these need paint repair.',
              ],
            },
          ],
        },
      ]}
      faqs={[
        { q: 'How much does paint correction cost in Lahore?', a: 'At AutoGloss, a single-stage polish is included in the Rs. 5,999 Signature Detail, a 2–3 step compound polish with swirl removal is Rs. 8,999 (Premium Detail), and complete paint correction with a 1-year ceramic coating is Rs. 14,999–18,999.' },
        { q: 'Is compound polish the same as paint correction?', a: 'Compound polishing is the main technique used in paint correction. A 2–3 step compound polish cuts out swirls and light scratches and then refines the paint to a high gloss.' },
        { q: 'Should I get paint correction before ceramic coating?', a: 'Yes. A ceramic coating locks in whatever is underneath it, so the paint should be corrected first. AutoGloss Ceramic Protection includes complete paint correction before the coating.' },
        { q: 'Can paint correction be done at home?', a: 'Yes. AutoGloss is a mobile service and performs paint correction at your home or office anywhere in Lahore.' },
      ]}
      whatsappText="Hi AutoGloss! I'd like paint correction / swirl removal. My car and area in Lahore: "
      related={[
        { href: '/services/compound-polish-lahore/', label: 'Compound polish (Premium Detail)' },
        { href: '/services/ceramic-coating/', label: 'Ceramic coating' },
        { href: '/car-detailing-price-lahore/', label: 'Full price list' },
        { href: '/service-areas/', label: 'Areas we serve' },
      ]}
      extraSchema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Paint Correction',
          serviceType: 'Car paint correction',
          provider: { '@id': 'https://autogloss.pk/#business' },
          areaServed: { '@type': 'City', name: 'Lahore' },
          offers: { '@type': 'AggregateOffer', lowPrice: '5999', highPrice: '18999', priceCurrency: 'PKR' },
        },
      ]}
    />
  )
}
