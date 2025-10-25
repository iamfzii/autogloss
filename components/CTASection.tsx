'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from '@/lib/icons'
import FadeInView from './FadeInView'

const ArrowRight = () => (
  <svg className="text-sm group-hover:translate-x-1 transition-transform duration-300" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
  </svg>
)

export default function CTASection() {
  return (
    <section className="section-spacing bg-primary-900 relative overflow-hidden">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-800 to-primary-900"></div>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container-apple relative z-10">
        <FadeInView className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight"
          >
            Ready to transform your car?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-primary-200 leading-relaxed"
          >
            Book your appointment today and experience the AutoGloss difference.
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/booking"
              className="group bg-white text-primary-900 px-8 py-4 rounded-2xl font-semibold text-base shadow-apple-xl hover:shadow-apple transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-center flex items-center justify-center space-x-2"
            >
              <span>Book Your Appointment</span>
              <ArrowRight />
            </Link>
            <a
              href="https://wa.me/923211193183"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20BA59] text-white px-8 py-4 rounded-2xl font-semibold text-base flex items-center justify-center space-x-2 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-apple-lg w-full sm:w-auto"
            >
              <FaWhatsapp className="text-xl" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="flex items-center justify-center space-x-2 text-primary-200 pt-2">
            <FaPhone className="text-sm" />
            <span className="text-sm">Or call us:</span>
            <a href="tel:+923211193183" className="font-semibold text-white hover:text-primary-100 transition-colors">
              0321-1193183
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-white">500+</div>
              <div className="text-sm text-primary-300">Happy Customers</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-white">4.9★</div>
              <div className="text-sm text-primary-300">Average Rating</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-white">5+</div>
              <div className="text-sm text-primary-300">Years Experience</div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  )
}
