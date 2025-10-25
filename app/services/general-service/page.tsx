'use client'

import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp } from '@/lib/icons'
import FadeInView from '@/components/FadeInView'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export default function CompoundPolishPage() {
  const features = [
    "Cutting - Remove deep scratches and oxidation",
    "Polishing - Enhance shine and depth",
    "Finishing - Perfect mirror-like gloss"
  ]

  const process = [
    {
      step: "1",
      title: "Cutting",
      desc: "Remove deep scratches, swirl marks, and oxidation using professional cutting compounds to restore the paint surface"
    },
    {
      step: "2",
      title: "Polishing",
      desc: "Enhance paint depth and clarity with advanced polishing compounds to bring out the true color and shine"
    },
    {
      step: "3",
      title: "Finishing",
      desc: "Final buffing with ultra-fine finishing polish to achieve a flawless, mirror-like gloss finish"
    }
  ]

  const benefits = [
    { title: "Remove Scratches", desc: "Eliminate swirl marks and light scratches" },
    { title: "Restore Paint", desc: "Bring back original paint depth and color" },
    { title: "Mirror Finish", desc: "Achieve showroom-quality shine" },
    { title: "Long-Lasting", desc: "Results last for months with proper care" }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar forceScrolled={true} />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 via-purple-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <FadeInView direction="left">
                <div className="inline-flex items-center space-x-2 bg-accent-100 border border-accent-300 px-4 py-2 rounded-full">
                  <FaStar className="text-accent-600" />
                  <span className="text-accent-800 font-semibold text-sm">Professional Paint Restoration</span>
                </div>
              </FadeInView>

              <FadeInView direction="left" delay={0.2}>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                  3-Step Compound <span className="bg-gradient-to-r from-primary-600 to-purple-800 bg-clip-text text-transparent">Polish</span>
                </h1>
              </FadeInView>

              <FadeInView direction="left" delay={0.4}>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Restore your car's paint to showroom condition with our professional 3-step compound polishing process. Remove scratches, enhance depth, and achieve a perfect mirror finish.
                </p>
              </FadeInView>

              <FadeInView direction="left" delay={0.6}>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <FaClock className="text-primary-600 text-xl" />
                    <span className="font-semibold text-gray-700">1.5-2 Hours Duration</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaShieldAlt className="text-primary-600 text-xl" />
                    <span className="font-semibold text-gray-700">100% Satisfaction Guaranteed</span>
                  </div>
                </div>
              </FadeInView>

              <FadeInView direction="left" delay={0.8}>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/booking" className="btn-primary text-center">
                    Book Now
                  </Link>
                  <a href="https://wa.me/923211193183" className="btn-secondary text-center flex items-center justify-center space-x-2">
                    <FaWhatsapp className="text-xl" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </FadeInView>
            </div>

            {/* Pricing Card */}
            <FadeInView direction="right">
              <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border-4 border-purple-600">
                <div className="text-center border-b border-gray-200 pb-6">
                  <p className="text-gray-600 mb-2">Fixed Price Package</p>
                  <p className="text-6xl font-bold text-purple-700">Rs. 3,500</p>
                  <p className="text-gray-500 mt-2">Complete 3-Step Compound Polish</p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-lg text-gray-900">Process Includes:</h3>
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <FaCheckCircle className="text-green-600 text-lg flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                  <p className="text-purple-900 font-semibold text-sm">
                    ✨ Professional machine polishing with premium compounds
                  </p>
                </div>

                <Link href="/booking" className="block w-full text-center bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Book This Service
                </Link>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="text-center mb-16">
              <h2 className="section-heading">Our 3-Step Compound Polish Process</h2>
              <p className="text-xl text-gray-600">Professional paint correction system</p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <FadeInView delay={index * 0.2} key={index}>
                <div className="bg-gradient-to-br from-purple-50 to-primary-50 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border-2 border-purple-200">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{item.title}</h3>
                  <p className="text-gray-600 text-center leading-relaxed">{item.desc}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Results */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="text-center mb-16">
              <h2 className="section-heading">See The Transformation</h2>
              <p className="text-xl text-gray-600">From dull to brilliant shine</p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { before: "Swirl marks and scratches", after: "Flawless, smooth surface" },
              { before: "Dull, faded paint", after: "Deep, vibrant color" },
              { before: "Oxidized finish", after: "Mirror-like gloss" },
              { before: "Lack of depth", after: "Showroom shine" }
            ].map((item, index) => (
              <FadeInView delay={index * 0.2} key={index}>
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
                  <div className="grid grid-cols-2">
                    <div className="bg-red-50 p-6 border-r border-gray-200">
                      <p className="text-xs font-bold text-red-700 mb-2">BEFORE</p>
                      <p className="text-sm text-gray-700">{item.before}</p>
                    </div>
                    <div className="bg-green-50 p-6">
                      <p className="text-xs font-bold text-green-700 mb-2">AFTER</p>
                      <p className="text-sm text-gray-700">{item.after}</p>
                    </div>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="text-center mb-16">
              <h2 className="section-heading">Why Choose 3-Step Compound Polish?</h2>
              <p className="text-xl text-gray-600">The benefits of professional polishing</p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <FadeInView delay={index * 0.2} key={index}>
                <div className="bg-gradient-to-br from-purple-50 to-primary-50 rounded-xl p-6 shadow-lg card-hover text-center border-2 border-purple-200">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.desc}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Addon Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-accent-100 to-primary-100 rounded-full mb-3">
                <span className="text-sm font-bold text-primary-900">Addon Services</span>
              </div>
              <h2 className="section-heading">Enhance Your Polish Package</h2>
              <p className="text-xl text-gray-600">Add these professional services for just Rs. 1,000 each</p>
            </div>
          </FadeInView>

          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden -mx-4 sm:-mx-6">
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
                <FadeInView delay={index * 0.2} key={index}>
                  <div
                    className="bg-gradient-to-br from-purple-50 to-primary-50 rounded-2xl shadow-lg p-6 border-2 border-purple-200 flex-shrink-0 w-[280px] snap-center"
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

                    <div className="pt-4 border-t border-purple-300 text-center">
                      <p className="text-3xl font-bold text-purple-700">Rs. 1,000</p>
                      <p className="text-xs text-gray-500 mt-1">Add to your package</p>
                    </div>
                  </div>
                </FadeInView>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {[1, 2, 3].map((index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-purple-400"></div>
              ))}
            </div>
          </div>

          {/* Desktop: Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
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
              <FadeInView delay={index * 0.2} key={index}>
                <div
                  className="bg-gradient-to-br from-purple-50 to-primary-50 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 border-2 border-purple-200 hover:border-purple-400 hover:-translate-y-1"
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

                  <div className="pt-4 border-t border-purple-300 text-center">
                    <p className="text-3xl font-bold text-purple-700">Rs. 1,000</p>
                    <p className="text-xs text-gray-500 mt-1">Add to your package</p>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>

          <FadeInView>
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4 text-lg">Want to add these to your booking?</p>
              <a
                href="https://wa.me/923211193183"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <FaWhatsapp className="text-2xl" />
                <span>Book with Addons</span>
              </a>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Why AutoGloss */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Why AutoGloss Compound Polish?</h2>
              <p className="text-xl text-purple-100">The professional difference</p>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Professional Equipment", desc: "Dual-action polishers and premium compounds" },
              { title: "Expert Technicians", desc: "Trained in professional paint correction techniques" },
              { title: "3-Step System", desc: "Comprehensive process for perfect results" },
              { title: "Quality Products", desc: "Premium cutting, polishing, and finishing compounds" },
              { title: "Fixed Price", desc: "Rs. 3,500 - No hidden charges" },
              { title: "Guaranteed Results", desc: "Satisfaction guaranteed or money back" }
            ].map((item, index) => (
              <FadeInView delay={index * 0.1} key={index}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-purple-100">{item.desc}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  )
}