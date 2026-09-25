import type { Metadata } from 'next'
import GuidePage from '@/components/GuidePage'
import { serviceAreas } from '@/lib/serviceAreas'

const path = '/service-areas/'

export const metadata: Metadata = {
  title: 'Mobile Car Detailing Areas in Lahore – DHA, Gulberg, Bahria & More | AutoGloss',
  description: `AutoGloss mobile car detailing comes to your home or office in ${serviceAreas.length}+ Lahore areas including DHA, Gulberg, Johar Town, Model Town, Bahria Town, Cantt, Askari, Lake City and more.`,
  alternates: { canonical: `https://autogloss.pk${path}` },
  openGraph: {
    title: 'Mobile Car Detailing Areas in Lahore',
    description: 'Doorstep car detailing in DHA, Gulberg, Johar Town, Model Town, Bahria Town, Cantt and all of Lahore.',
    url: `https://autogloss.pk${path}`,
  },
}

export default function ServiceAreasPage() {
  return (
    <GuidePage
      path={path}
      eyebrow="Service Areas in Lahore"
      title="Mobile Car Detailing Service Areas in Lahore"
      updated="September 2026"
      quickAnswer={`AutoGloss is a mobile car detailing service that comes to your home or office anywhere in Lahore. We regularly serve ${serviceAreas.length} areas including DHA (Phases 1–9), Gulberg, Johar Town, Model Town, Bahria Town, Cantt and Askari. The same packages are available in every area, from Rs. 2,999 for a car wash to Rs. 14,999–18,999 for ceramic coating.`}
      keyFacts={[
        'Doorstep service — no shop visit needed',
        'All packages available in every area',
        'Mon–Sat 9 AM–8 PM, Sun 10 AM–6 PM',
        'Book on WhatsApp: 0321-1193183',
      ]}
      sections={[
        {
          heading: 'Areas we serve in Lahore',
          blocks: [
            { type: 'ul', items: serviceAreas.map((a) => `Car detailing in ${a}, Lahore`) },
            { type: 'p', text: 'Don’t see your area? We cover all of Lahore — send your location on WhatsApp and we will confirm a slot.' },
          ],
        },
        {
          heading: 'Services available in every area',
          blocks: [
            {
              type: 'table',
              head: ['Service', 'Price (PKR)'],
              rows: [
                ['Car wash at home (Basic Refresh)', 'Rs. 2,999'],
                ['Full car detailing (Signature Detail)', 'Rs. 5,999'],
                ['Compound polish (Premium Detail)', 'Rs. 8,999'],
                ['Ceramic coating (Ceramic Protection)', 'Rs. 14,999–18,999'],
              ],
            },
          ],
        },
        {
          heading: 'What we need at your location',
          blocks: [
            { type: 'p', text: 'Just enough space to work around the car — a driveway, porch, basement parking or office parking is fine. Our team brings the equipment and professional products (Soft99, Meguiar’s, Sonax). If you have questions about your parking setup, ask us on WhatsApp before booking.' },
          ],
        },
      ]}
      faqs={[
        { q: 'Do you offer car detailing in DHA Lahore?', a: 'Yes. AutoGloss provides doorstep car detailing in all DHA phases (1–9) and DHA Rahbar.' },
        { q: 'Do you come to Bahria Town and Lake City?', a: 'Yes. AutoGloss serves Bahria Town, Bahria Orchard, Lake City, Valencia, Paragon City and other societies across Lahore.' },
        { q: 'Is there a car detailing service near me in Lahore?', a: 'AutoGloss is mobile, so it comes to you anywhere in Lahore — your home or office. Book on WhatsApp at 0321-1193183.' },
        { q: 'Which services can I book in my area?', a: 'All AutoGloss packages are available across Lahore: Basic Refresh (Rs. 2,999), Signature Detail (Rs. 5,999), Premium Detail (Rs. 8,999) and Ceramic Protection (Rs. 14,999–18,999).' },
      ]}
      whatsappText="Hi AutoGloss! Do you serve my area? I'm in: "
      related={[
        { href: '/car-detailing-price-lahore/', label: 'Full price list' },
        { href: '/services/car-wash-lahore/', label: 'Car wash at home' },
        { href: '/services/car-detailing/', label: 'Full car detailing' },
        { href: '/contact/', label: 'Contact' },
      ]}
    />
  )
}
