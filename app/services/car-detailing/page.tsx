import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp } from '@/lib/icons'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export const metadata: Metadata = {
  title: 'Car Detailing in Lahore at Home – Rs. 5,999 | AutoGloss',
  description: 'Our most popular car detailing package in Lahore. Deep exterior wash, interior deep cleaning, engine bay cleaning, single-stage polish & tire restoration. Only Rs. 5,999. Book now!',
  keywords: 'car detailing lahore, signature detail, paint correction lahore, interior cleaning, engine bay cleaning, best car detailing',
  alternates: {
    canonical: 'https://autogloss.pk/services/car-detailing/',
  },
  openGraph: {
    title: 'Car Detailing in Lahore at Home – Rs. 5,999 | AutoGloss',
    description: 'Most popular car detailing package. Deep wash, interior cleaning, engine bay, polish & tire restoration. Rs. 5,999.',
    url: 'https://autogloss.pk/services/car-detailing/',
  },
}

export default function CarDetailingPage() {
  const features = [
    "Deep exterior wash",
    "Interior deep cleaning",
    "Engine bay cleaning",
    "Single-stage polish (shine boost)",
    "Tire + trim restoration",
    "Door jambs & hidden spots cleaning"
  ]

  const process = [
    {
      step: "1",
      title: "Deep Exterior Wash",
      desc: "Complete hand wash with premium foam from Meguiar's & Sonax, followed by thorough drying to prevent water spots"
    },
    {
      step: "2",
      title: "Interior Deep Clean",
      desc: "Vacuum, deep clean seats & carpets, dashboard treatment, and leather conditioning for a fresh cabin"
    },
    {
      step: "3",
      title: "Polish & Finishing",
      desc: "Engine bay cleaning, single-stage polish for shine boost, tire + trim restoration for that showroom look"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', name: 'Signature Detail', description: 'Most booked car detailing package in Lahore. Deep exterior wash, interior deep cleaning, engine bay cleaning, single-stage polish & tire restoration. Rs. 5,999.',
        provider: { '@type': 'LocalBusiness', name: 'AutoGloss', '@id': 'https://autogloss.pk/#business' },
        areaServed: { '@type': 'City', name: 'Lahore' },
        offers: { '@type': 'Offer', price: '5999', priceCurrency: 'PKR', availability: 'https://schema.org/InStock' },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://autogloss.pk' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://autogloss.pk/#services' },
          { '@type': 'ListItem', position: 3, name: 'Signature Detail', item: 'https://autogloss.pk/services/car-detailing/' },
        ]
      }) }} />
      <Navbar forceScrolled={true} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 via-blue-50 to-gray-50">
        <div className="container-apple">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-up duration-500">
              <div className="inline-flex items-center space-x-2 bg-red-100 border border-red-300 px-4 py-2 rounded-full">
                <span className="text-red-600 text-sm">🔥</span>
                <span className="text-red-800 font-semibold text-sm">MOST BOOKED Package</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight animate-fade-up duration-500">
                Signature <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Detail</span>
                <span className="block text-2xl md:text-3xl text-gray-600 font-semibold mt-3">Car Detailing in Lahore at Your Doorstep</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Our most popular package — complete vehicle transformation with deep cleaning, paint correction, and professional finishing. 60-70% of our customers choose this one.
              </p>

              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center space-x-2">
                  <FaClock className="text-primary-600 text-xl" />
                  <span className="font-semibold text-gray-700">2-3 Hours Duration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaShieldAlt className="text-primary-600 text-xl" />
                  <span className="font-semibold text-gray-700">100% Satisfaction Guaranteed</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="https://wa.me/923211193183?text=Hi! I'd like to book the Signature Detail package (Rs. 5,999)" className="btn-primary text-center flex items-center justify-center space-x-2">
                  <FaWhatsapp className="text-xl" />
                  <span>Book on WhatsApp</span>
                </a>
                <a href="tel:+923211193183" className="btn-secondary text-center">
                  Call: 0321-1193183
                </a>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border-4 border-primary-600 animate-fade-up duration-500 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full text-white text-xs font-bold shadow-lg">
                🔥 MOST BOOKED
              </div>
              <div className="text-center border-b border-gray-200 pb-6 pt-2">
                <p className="text-6xl font-bold text-primary-700">Rs. 5,999</p>
                <p className="text-gray-500 mt-2">Complete Signature Detail</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg text-gray-900">Package Includes:</h3>
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <FaCheckCircle className="text-green-600 text-lg flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href="https://wa.me/923211193183?text=Hi! I'd like to book the Signature Detail package (Rs. 5,999)" className="block w-full text-center bg-gradient-to-r from-[#25D366] to-[#20BA59] text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                <span className="flex items-center justify-center gap-2">
                  <FaWhatsapp className="text-2xl" />
                  Book This Package
                </span>
              </a>

              <p className="text-center text-xs text-gray-500">
                💡 Upgrade to <Link href="/services/compound-polish-lahore" className="text-purple-600 font-bold hover:underline">Premium Detail (Rs. 8,999)</Link> for compound polish + interior shampoo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-white">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="section-heading">What&apos;s Included in Signature Detail</h2>
            <p className="text-xl text-gray-600">Everything your car needs for a complete transformation</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up duration-500">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl hover:shadow-lg transition-all duration-300 border-2 border-primary-200">
                <FaCheckCircle className="text-green-600 text-2xl flex-shrink-0 mt-1" />
                <span className="text-gray-800 font-semibold text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-gray-50">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="section-heading">Our Signature Detail Process</h2>
            <p className="text-xl text-gray-600">Professional system using Soft99, Meguiar&apos;s & Sonax products</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
            {process.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{item.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Signature Detail */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why 60-70% Customers Choose Signature Detail</h2>
            <p className="text-xl text-primary-100">The perfect balance of value and results</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
            {[
              { title: "Complete Coverage", desc: "Every part of your car gets professional attention" },
              { title: "Shine Boost Polish", desc: "Single-stage polish to remove light swirls and restore paint depth" },
              { title: "Engine Bay Cleaning", desc: "Professional engine bay detailing for a clean, well-maintained look" },
              { title: "Premium Products", desc: "We use Soft99, Meguiar's & Sonax — no cheap alternatives" },
              { title: "Doorstep Service", desc: "We come to your home or office anywhere in Lahore" },
              { title: "Satisfaction Guaranteed", desc: "We ensure you're 100% happy with the results" }
            ].map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-primary-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  )
}
