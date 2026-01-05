import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp } from '@/lib/icons'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export const metadata: Metadata = {
  title: '3-Step Car Detailing Service - Rs. 5,000 - AutoGloss Lahore',
<<<<<<< HEAD
  description: 'Professional 3-Step Car Detailing in Lahore. Exterior wash, interior deep clean, engine bay detailing, exterior polish & more. Only Rs. 5,000. Book now!',
=======
  description: 'Professional 3-Step Car Detailing in Lahore. Exterior wash, interior deep clean, engine bay detailing, paint correction & more. Only Rs. 5,000. Book now!',
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
  keywords: 'car detailing lahore, 3 step detailing, paint correction lahore, interior cleaning, engine bay cleaning',
}

export default function CarDetailingPage() {
  const features = [
    "Exterior Wash & Dry",
    "Interior Deep Clean",
    "Engine Bay & Detailing",
    "Door Jambs & Hidden Spots Cleaning",
<<<<<<< HEAD
    "Exterior Polish (Swirl Removal)",
=======
    "Paint Correction (Swirl Removal)",
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
    "Leather Cleaning & Conditioning"
  ]

  const process = [
    {
      step: "1",
      title: "Exterior Wash & Dry",
      desc: "Complete hand wash with premium foam, followed by thorough drying to prevent water spots"
    },
    {
      step: "2",
      title: "Interior Deep Clean",
      desc: "Vacuum, shampoo seats, dashboard cleaning, and leather conditioning for a fresh cabin"
    },
    {
      step: "3",
      title: "Finishing Touches",
<<<<<<< HEAD
      desc: "Engine bay detailing, door jambs cleaning, and professional exterior polish for swirl removal"
=======
      desc: "Engine bay detailing, door jambs cleaning, and professional paint correction for swirl removal"
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar forceScrolled={true} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 via-blue-50 to-gray-50">
        <div className="container-apple">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-up duration-500">
              <div className="inline-flex items-center space-x-2 bg-accent-100 border border-accent-300 px-4 py-2 rounded-full">
                <FaStar className="text-accent-600" />
                <span className="text-accent-800 font-semibold text-sm">Professional 3-Step Process</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight animate-fade-up duration-500">
                3-Step Car <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Detailing</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
<<<<<<< HEAD
                Complete vehicle transformation with our proven 3-step process. From exterior wash to interior deep clean and professional exterior polish - we cover it all.
=======
                Complete vehicle transformation with our proven 3-step process. From exterior wash to interior deep clean and professional paint correction - we cover it all.
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
                <Link href="/booking" className="btn-primary text-center">
                  Book Now
                </Link>
                <a href="https://wa.me/923211193183" className="btn-secondary text-center flex items-center justify-center space-x-2">
                  <FaWhatsapp className="text-xl" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border-4 border-primary-600 animate-fade-up duration-500">
              <div className="text-center border-b border-gray-200 pb-6">
                <p className="text-gray-600 mb-2">Fixed Price Package</p>
                <p className="text-6xl font-bold text-primary-700">Rs. 5,000</p>
                <p className="text-gray-500 mt-2">Complete 3-Step Detailing</p>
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

              <Link href="/booking" className="block w-full text-center bg-gradient-to-r from-primary-600 to-primary-700 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                Book This Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-white">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="section-heading">What&apos;s Included in 3-Step Detailing</h2>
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

      {/* 3-Step Process */}
      <section className="py-20 bg-gray-50">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="section-heading">Our 3-Step Detailing Process</h2>
            <p className="text-xl text-gray-600">Professional system, proven results</p>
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

      {/* Addon Services */}
      <section className="py-20 bg-white">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-accent-100 to-primary-100 rounded-full mb-3">
              <span className="text-sm font-bold text-primary-900">Addon Services</span>
            </div>
            <h2 className="section-heading">Enhance Your Detailing Package</h2>
<<<<<<< HEAD
            <p className="text-xl text-gray-600">Add these professional services for just Rs. 2,000 each</p>
=======
            <p className="text-xl text-gray-600">Add these professional services for just Rs. 1,000 each</p>
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
          </div>

          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden -mx-4 sm:-mx-6 animate-fade-up duration-500">
            <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 sm:px-6">
              {[
                {
                  name: "HeadLight Restoration",
                  description: "Professional restoration to remove yellowing and cloudiness, improving visibility and appearance",
                  icon: "💡",
                  benefits: ["Improves night visibility", "Removes UV damage", "Like-new appearance"]
                },
                {
                  name: "Trim Restoration",
                  description: "Restore faded plastic trims to their original black finish with long-lasting protection",
                  icon: "✨",
                  benefits: ["Restores black color", "UV protection", "Prevents fading"]
                },
                {
                  name: "Fabric & Carpet Cleaning",
                  description: "Deep cleaning and stain removal for all fabric surfaces including seats and carpets",
                  icon: "🧼",
                  benefits: ["Removes tough stains", "Eliminates odors", "Sanitizes fabric"]
                }
              ].map((addon, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl shadow-lg p-6 border-2 border-primary-200 flex-shrink-0 w-[280px] snap-center"
                >
                  <div className="text-center mb-4">
                    <div className="text-5xl mb-3">{addon.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{addon.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{addon.description}</p>
                  </div>

                  <div className="space-y-2 mb-4">
                    {addon.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm text-gray-700">
                        <FaCheckCircle className="text-green-600 flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-primary-300 text-center">
<<<<<<< HEAD
                    <p className="text-3xl font-bold text-primary-700">Rs. 2,000</p>
=======
                    <p className="text-3xl font-bold text-primary-700">Rs. 1,000</p>
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
                    <p className="text-xs text-gray-500 mt-1">Add to your package</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {[1, 2, 3].map((index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-primary-400"></div>
              ))}
            </div>
          </div>

          {/* Desktop: Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-8 max-w-5xl mx-auto animate-fade-up duration-500">
            {[
              {
                name: "HeadLight Restoration",
                description: "Professional restoration to remove yellowing and cloudiness, improving visibility and appearance",
                icon: "💡",
                benefits: ["Improves night visibility", "Removes UV damage", "Like-new appearance"]
              },
              {
                name: "Trim Restoration",
                description: "Restore faded plastic trims to their original black finish with long-lasting protection",
                icon: "✨",
                benefits: ["Restores black color", "UV protection", "Prevents fading"]
              },
              {
                name: "Fabric & Carpet Cleaning",
                description: "Deep cleaning and stain removal for all fabric surfaces including seats and carpets",
                icon: "🧼",
                benefits: ["Removes tough stains", "Eliminates odors", "Sanitizes fabric"]
              }
            ].map((addon, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 border-2 border-primary-200 hover:border-primary-400 hover:-translate-y-1"
              >
                <div className="text-center mb-4">
                  <div className="text-5xl mb-3">{addon.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{addon.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{addon.description}</p>
                </div>

                <div className="space-y-2 mb-4">
                  {addon.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm text-gray-700">
                      <FaCheckCircle className="text-green-600 flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-primary-300 text-center">
<<<<<<< HEAD
                  <p className="text-3xl font-bold text-primary-700">Rs. 2,000</p>
=======
                  <p className="text-3xl font-bold text-primary-700">Rs. 1,000</p>
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
                  <p className="text-xs text-gray-500 mt-1">Add to your package</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4 text-lg">Want to add these to your booking?</p>
            <a
              href="https://wa.me/923211193183"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <FaWhatsapp className="text-2xl" />
              <span>Book with Addons</span>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose 3-Step */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-apple">
          <div className="text-center mb-16 animate-fade-up duration-500">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose 3-Step Car Detailing?</h2>
            <p className="text-xl text-primary-100">The AutoGloss difference</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
            {[
              { title: "Complete Coverage", desc: "Every part of your car gets professional attention" },
<<<<<<< HEAD
              { title: "Exterior Polish", desc: "Remove swirls and restore your paint's shine" },
=======
              { title: "Paint Correction", desc: "Remove swirls and restore your paint's shine" },
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
              { title: "Engine Bay Detailing", desc: "Clean engine bay for better performance" },
              { title: "Leather Care", desc: "Professional cleaning and conditioning" },
              { title: "Fixed Price", desc: "Rs. 5,000 - No hidden charges" },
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
