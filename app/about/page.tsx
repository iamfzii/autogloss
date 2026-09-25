import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaAward, FaUsers, FaShieldAlt, FaClock, FaStar, FaHeart, FaLeaf, FaHandshake } from 'react-icons/fa'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export const metadata: Metadata = {
  title: 'About AutoGloss - Premium Car Detailing Experts in Lahore',
  description: 'Learn about AutoGloss, Lahore\'s premier car detailing service. 5+ years of excellence, 500+ satisfied customers, and a commitment to perfection.',
  keywords: 'about autogloss, car detailing lahore, professional detailers, car care experts lahore',
  alternates: {
    canonical: 'https://autogloss.pk/about/',
  },
  openGraph: {
    title: 'About AutoGloss - Car Detailing Experts in Lahore',
    description: '5+ years of excellence, 500+ satisfied customers. Learn about Lahore\'s premier car detailing service.',
    url: 'https://autogloss.pk/about/',
  },
}

export default function AboutPage() {
  const values = [
    {
      icon: FaHeart,
      title: "Passion for Perfection",
      description: "Every car we detail receives meticulous attention. We're not satisfied until your vehicle looks showroom perfect."
    },
    {
      icon: FaShieldAlt,
      title: "Trust & Integrity",
      description: "Transparent pricing, honest recommendations, and guaranteed satisfaction. Your trust is our most valuable asset."
    },
    {
      icon: FaLeaf,
      title: "Eco-Conscious",
      description: "We use environmentally friendly products that are safe for your family, pets, and the planet."
    },
    {
      icon: FaHandshake,
      title: "Customer First",
      description: "Your satisfaction drives everything we do. We listen, deliver, and exceed expectations every time."
    }
  ]

  const milestones = [
    { year: "2018", title: "Founded", description: "Started with a vision to bring premium car care to Lahore" },
    { year: "2020", title: "Expanded", description: "Expanded our mobile doorstep service to all areas of Lahore" },
    { year: "2022", title: "500+ Clients", description: "Reached milestone of 500 satisfied customers" },
    { year: "2025", title: "Industry Leader", description: "Recognized as Lahore's premier car detailing service" }
  ]

  const team = [
    {
      name: "Hassan Ahmed",
      role: "Founder & Master Detailer",
      experience: "10+ years",
      description: "Trained in advanced detailing techniques from international experts"
    },
    {
      name: "Usman Khan",
      role: "Senior Technician",
      experience: "7+ years",
      description: "Specialist in paint correction and ceramic coating applications"
    },
    {
      name: "Ali Raza",
      role: "Interior Specialist",
      experience: "5+ years",
      description: "Expert in leather treatment and interior restoration"
    }
  ]

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "5+", label: "Years Experience" },
    { number: "4.9/5", label: "Customer Rating" },
    { number: "100%", label: "Satisfaction Rate" }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white">
        <div className="container-apple">
          <div className="text-center max-w-4xl mx-auto space-y-6 animate-fade-up duration-500">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              <FaAward className="text-yellow-300" />
              <span className="font-semibold text-sm">Lahore's Premier Car Detailing Service</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight animate-fade-up duration-500">
              Transforming Cars Into Masterpieces Since 2018
            </h1>

            <p className="text-xl text-blue-100 leading-relaxed">
              We're not just another car wash. We're passionate automotive care specialists dedicated to making your vehicle look and feel extraordinary.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <p className="text-4xl font-bold text-accent-400">{stat.number}</p>
                  <p className="text-primary-100 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container-apple">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-up duration-500">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  AutoGloss was born from a simple observation: car owners in Lahore deserved better than basic car washes that left their vehicles looking average.
                </p>
                <p>
                  Founded in 2018 by Hassan Ahmed, a passionate automotive enthusiast with over a decade of detailing experience, AutoGloss set out to revolutionize car care in Pakistan.
                </p>
                <p>
                  What started as a one-man operation has grown into Lahore's most trusted car detailing service, serving over 500 satisfied customers and setting new standards for quality and professionalism.
                </p>
                <p className="text-primary-700 font-semibold">
                  Today, we combine international-standard techniques with premium products to deliver results that exceed expectations every single time.
                </p>
              </div>
              <Link href="/booking" className="inline-block bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                Experience the Difference
              </Link>
            </div>

            {/* Timeline */}
            <div className="space-y-6 animate-fade-up duration-500">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4 bg-gradient-to-r from-primary-50 to-primary-100 p-6 rounded-xl border-l-4 border-primary-600">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {milestone.year}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{milestone.title}</h3>
                    <p className="text-gray-700">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What We Stand For
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our core values guide every service we provide and every customer interaction
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-up duration-500">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="text-primary-700 text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-white">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trained professionals passionate about automotive perfection
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
            {team.map((member, index) => (
              <div key={index} className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 border-2 border-primary-200 hover:border-primary-300 transition-all duration-300">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-6 mx-auto">
                  {member.name.charAt(0)}
                </div>
                <div className="text-center space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-primary-700 font-semibold">{member.role}</p>
                  <div className="inline-flex items-center space-x-2 bg-primary-100 px-3 py-1 rounded-full">
                    <FaClock className="text-primary-700" />
                    <span className="text-primary-900 font-semibold text-sm">{member.experience}</span>
                  </div>
                  <p className="text-gray-600 pt-2">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Customers Choose AutoGloss
            </h2>
            <p className="text-xl text-primary-100">
              Excellence in every detail, every time
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-up duration-500">
            {[
              { icon: FaAward, title: "Certified Professionals", desc: "Internationally trained detailing experts" },
              { icon: FaStar, title: "Premium Products", desc: "Only the best products for your vehicle" },
              { icon: FaShieldAlt, title: "100% Guaranteed", desc: "Complete satisfaction or money back" },
              { icon: FaClock, title: "Punctual Service", desc: "We respect your time and schedule" },
              { icon: FaUsers, title: "500+ Happy Clients", desc: "Join our community of satisfied customers" },
              { icon: FaLeaf, title: "Eco-Friendly", desc: "Safe for your family and the environment" }
            ].map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <item.icon className="text-5xl text-accent-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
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
