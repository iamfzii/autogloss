import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'

// Lazy load client components
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const BookingForm = dynamic(() => import('@/components/BookingForm'), { ssr: false, loading: () => <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div> })

export const metadata: Metadata = {
  title: 'Book Appointment - AutoGloss Car Detailing Lahore',
  description: 'Book your car detailing service online. Easy 6-step booking process. Get 10% off your first service. Mobile service available across Lahore.',
  alternates: {
    canonical: 'https://autogloss.pk/booking/',
  },
  keywords: 'book car detailing lahore, car wash booking, online booking lahore, mobile car service',
}

interface Service {
  name: string;
  price: string;
  popular: boolean;
}

const services: Service[] = [
    { name: "Car Detailing", price: "Starting from Rs. 5000", popular: true },
    { name: "Interior Clean", price: "Starting from Rs. 2000", popular: false },
    { name: "Deep Wash", price: "Starting from Rs. 1500", popular: false },
    { name: "General Service", price: "Starting from Rs. 2500", popular: false },
]

export default function BookingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <BookingForm services={services} />
      <Footer />
    </div>
  )
}
