'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FaFacebook, FaInstagram, FaWhatsapp, FaPhone, FaMapMarkerAlt, FaEnvelope, FaClock } from '@/lib/icons'

export default function Footer() {
  const services = [
    { name: 'Basic Refresh', href: '/services/car-wash-lahore', price: '2,999 PKR' },
    { name: 'Signature Detail', href: '/services/car-detailing', price: '5,999 PKR' },
    { name: 'Premium Detail', href: '/services/compound-polish-lahore', price: '8,999 PKR' },
    { name: 'Ceramic Protection', href: '/services/ceramic-coating', price: '14,999+ PKR' },
    { name: 'Interior Detailing', href: '/services/interior-detailing-lahore/', price: '' },
    { name: 'Paint Correction', href: '/services/paint-correction-lahore/', price: '' },
  ]

  return (
    <footer className="bg-primary-50 text-primary-900 border-t border-primary-100">
      {/* Main Footer Content */}
      <div className="container-apple section-spacing">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center justify-center md:justify-start">
              <div className="w-[125px] h-[75px] relative">
                <Image
                  src="/images/logo-autogloss.pk.png"
                  alt="AutoGloss Car Detailing Logo"
                  width={250}
                  height={150}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <p className="text-primary-600 leading-relaxed text-center md:text-left">
              Premium car detailing at your doorstep — without premium prices. Serving all major areas of Lahore.
            </p>
            <div className="flex space-x-3 justify-center md:justify-start">
              <a
                href="https://www.facebook.com/autogloss"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-100 hover:bg-primary-200 p-3 rounded-xl transition-all duration-300 transform hover:scale-110"
              >
                <FaFacebook className="text-xl text-primary-700" />
              </a>
              <a
                href="https://www.instagram.com/autogloss"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-100 hover:bg-primary-200 p-3 rounded-xl transition-all duration-300 transform hover:scale-110"
              >
                <FaInstagram className="text-xl text-primary-700" />
              </a>
              <a
                href="https://wa.me/923211193183"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366]/10 hover:bg-[#25D366]/20 p-3 rounded-xl transition-all duration-300 transform hover:scale-110"
              >
                <FaWhatsapp className="text-xl text-[#25D366]" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-6 text-primary-900">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-primary-600 hover:text-primary-900 transition-colors duration-200 flex items-center space-x-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-primary-400 rounded-full group-hover:w-2 group-hover:h-2 transition-all duration-200"></span>
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-6 text-primary-900">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-primary-600 justify-center md:justify-start">
                <FaMapMarkerAlt className="text-primary-500 mt-1 flex-shrink-0" />
                <span className="text-sm">Mobile Doorstep Service — All Lahore</span>
              </li>
              <li className="flex items-center space-x-3 text-primary-600 justify-center md:justify-start">
                <FaPhone className="text-primary-500 flex-shrink-0" />
                <a href="tel:+923211193183" className="text-sm hover:text-primary-900 transition-colors">
                  0321-1193183
                </a>
              </li>
              <li className="flex items-center space-x-3 text-primary-600 justify-center md:justify-start">
                <FaEnvelope className="text-primary-500 flex-shrink-0" />
                <a href="mailto:info@autogloss.pk" className="text-sm hover:text-primary-900 transition-colors">
                  info@autogloss.pk
                </a>
              </li>
              <li className="flex items-start space-x-3 text-primary-600 justify-center md:justify-start">
                <FaClock className="text-primary-500 mt-1 flex-shrink-0" />
                <div className="text-sm">
                  <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p>Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-6 text-primary-900">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/car-detailing-price-lahore/" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                  Car Detailing Price List
                </Link>
              </li>
              <li>
                <Link href="/service-areas/" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                  Areas We Serve
                </Link>
              </li>
            </ul>

            {/* Trust Badges */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center space-x-2 text-sm text-primary-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-primary-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>100% Satisfaction Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-200">
        <div className="container-apple py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-600 text-sm">
              © {new Date().getFullYear()} AutoGloss. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-primary-600 hover:text-primary-900 transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
