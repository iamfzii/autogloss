import type { Metadata } from 'next'
import ContactClient from '@/components/ContactClient'

export const metadata: Metadata = {
  title: 'Contact AutoGloss - Get a Quote | Car Detailing Lahore',
  description: 'Contact AutoGloss for premium car detailing in Lahore. Call 0321-1193183, WhatsApp, or fill our contact form. Mobile doorstep service across DHA, Gulberg, Johar Town, Model Town & all Lahore.',
  keywords: 'contact autogloss, car detailing contact lahore, car wash near me lahore, car detailing phone number lahore, book car detailing',
  alternates: {
    canonical: 'https://autogloss.pk/contact/',
  },
  openGraph: {
    title: 'Contact AutoGloss - Car Detailing Lahore',
    description: 'Get in touch with AutoGloss for premium car detailing. Call, WhatsApp, or email us. Mobile doorstep service across all Lahore.',
    url: 'https://autogloss.pk/contact/',
  },
}

export default function ContactPage() {
  return <ContactClient />
}