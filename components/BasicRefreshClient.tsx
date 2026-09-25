'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp } from '@/lib/icons'
import FadeInView from '@/components/FadeInView'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export default function BasicRefreshClient() {
  const features = [
    "Exterior wash + wax",
    "Interior vacuum + wipe",
    "Tire shine",
    "Dashboard polish"
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar forceScrolled={true} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-emerald-50 via-green-50 to-gray-50">
        <div className="container-apple">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <FadeInView direction="left">
                <div className="inline-flex items-center space-x-2 bg-emerald-100 border border-emerald-300 px-4 py-2 rounded-full">
                  <span className="text-emerald-600 text-sm">🟢</span>
                  <span className="text-emerald-800 font-semibold text-sm">Quick & Professional</span>
                </div>
              </FadeInView>

              <FadeInView direction="left" delay={0.2}>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Basic <span className="bg-gradient-to-r from-emerald-500 to-emerald-700 bg-clip-text text-transparent">Refresh</span>
                  <span className="block text-2xl md:text-3xl text-gray-600 font-semibold mt-3">Car Wash at Home in Lahore</span>
                </h1>
              </FadeInView>

              <FadeInView direction="left" delay={0.4}>
                <p className="text-xl text-gray-600 leading-relaxed">
                  A quick but professional refresh for your car. Perfect for regular maintenance or when you want your ride looking clean without breaking the bank.
                </p>
              </FadeInView>

              <FadeInView direction="left" delay={0.6}>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <FaClock className="text-emerald-600 text-xl" />
                    <span className="font-semibold text-gray-700">1-1.5 Hours Duration</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaShieldAlt className="text-emerald-600 text-xl" />
                    <span className="font-semibold text-gray-700">Satisfaction Guaranteed</span>
                  </div>
                </div>
              </FadeInView>

              <FadeInView direction="left" delay={0.8}>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a href="https://wa.me/923211193183?text=Hi! I'd like to book the Basic Refresh package (Rs. 2,999)" className="btn-primary text-center flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700">
                    <FaWhatsapp className="text-xl" />
                    <span>Book on WhatsApp</span>
                  </a>
                  <a href="tel:+923211193183" className="btn-secondary text-center">
                    Call: 0321-1193183
                  </a>
                </div>
              </FadeInView>
            </div>

            {/* Pricing Card */}
            <FadeInView direction="right">
              <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border-4 border-emerald-500">
                <div className="text-center border-b border-gray-200 pb-6">
                  <p className="text-gray-600 mb-2">Entry Package</p>
                  <p className="text-6xl font-bold text-emerald-600">Rs. 2,999</p>
                  <p className="text-gray-500 mt-2">Quick Professional Refresh</p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-lg text-gray-900">Package Includes:</h3>
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-600 text-lg flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a href="https://wa.me/923211193183?text=Hi! I'd like to book the Basic Refresh package (Rs. 2,999)" className="block w-full text-center bg-gradient-to-r from-[#25D366] to-[#20BA59] text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  <span className="flex items-center justify-center gap-2">
                    <FaWhatsapp className="text-2xl" />
                    Book This Package
                  </span>
                </a>

                <p className="text-center text-xs text-gray-500">
                  💡 Want more? Upgrade to <Link href="/services/car-detailing" className="text-primary-600 font-bold hover:underline">Signature Detail (Rs. 5,999)</Link> for deep cleaning + polish
                </p>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-white">
        <div className="container-apple">
          <FadeInView>
            <div className="text-center mb-16">
              <h2 className="section-heading">What&apos;s Included in Basic Refresh</h2>
              <p className="text-xl text-gray-600">Professional-grade service at an entry-level price</p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              { title: "Exterior Wash + Wax", desc: "Premium foam wash followed by protective wax coating for lasting shine", icon: "🚿" },
              { title: "Interior Vacuum + Wipe", desc: "Thorough vacuuming and surface wipe-down of all interior areas", icon: "✨" },
              { title: "Tire Shine", desc: "Professional tire dressing for that deep, rich black look", icon: "🛞" },
              { title: "Dashboard Polish", desc: "Dashboard and center console polishing for a clean, fresh cabin feel", icon: "💎" },
            ].map((item, index) => (
              <FadeInView delay={index * 0.15} key={index}>
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl shadow-lg p-6 border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Compare / Upgrade */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white">
        <div className="container-apple">
          <FadeInView>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Looking for More?</h2>
              <p className="text-xl text-emerald-100">For just Rs. 3,000 more, get WAY more value with Signature Detail</p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeInView direction="left">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Basic Refresh — Rs. 2,999</h3>
                <ul className="space-y-2 text-emerald-100">
                  {features.map((f, i) => <li key={i} className="flex items-center gap-2"><FaCheckCircle className="text-emerald-300" />{f}</li>)}
                </ul>
              </div>
            </FadeInView>
            <FadeInView direction="right">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border-2 border-white/30">
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-xl font-bold">Signature Detail — Rs. 5,999</h3>
                  <span className="px-2 py-0.5 bg-red-500 rounded-full text-xs font-bold">POPULAR</span>
                </div>
                <ul className="space-y-2 text-white">
                  {["Deep exterior wash", "Interior deep cleaning", "Engine bay cleaning", "Single-stage polish", "Tire + trim restoration"].map((f, i) => <li key={i} className="flex items-center gap-2"><FaCheckCircle className="text-white" />{f}</li>)}
                </ul>
                <Link href="/services/car-detailing" className="mt-4 inline-flex items-center gap-2 bg-white text-emerald-800 px-5 py-2.5 rounded-lg font-bold hover:bg-gray-100 transition-all">
                  View Signature Detail →
                </Link>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  )
}