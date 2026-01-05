'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaPhone, FaWhatsapp, FaBars, FaTimes, FaChevronDown } from '@/lib/icons'

interface NavbarProps {
  forceScrolled?: boolean
}

export default function Navbar({ forceScrolled = false }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(forceScrolled)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (forceScrolled) {
      setIsScrolled(true)
      return
    }

    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [forceScrolled])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  const services = [
    { name: '3-Step Car Detailing', href: '/services/car-detailing', price: '5,000 PKR' },
    { name: '3-Step Compound Polish', href: '/services/general-service', price: '3,500 PKR' },
<<<<<<< HEAD
    { name: 'Ceramic Coating', href: '/services/ceramic-coating', price: 'Get Quote' },
    { name: 'Glass Coating', href: '/services/glass-coating', price: 'Get Quote' },
=======
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
  ]

  return (
    <>
      {/* Desktop Navbar - Hidden on Mobile */}
      <nav
<<<<<<< HEAD
        className={`hidden lg:block fixed w-full z-50 transition-all duration-500 ${isScrolled || forceScrolled
            ? 'bg-white/95 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] py-3 border-b border-primary-100/50'
            : 'py-4 bg-transparent'
          }`}
=======
        className={`hidden lg:block fixed w-full z-50 transition-all duration-500 ${
          isScrolled || forceScrolled
            ? 'bg-white/95 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] py-3 border-b border-primary-100/50'
            : 'py-4 bg-transparent'
        }`}
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <div className="relative w-[140px] h-[80px] transform group-hover:scale-105 transition-all duration-500">
                <Image
                  src="/images/logo-autogloss.pk.png"
                  alt="AutoGloss Car Detailing Logo"
                  width={250}
                  height={150}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="flex items-center space-x-2">
              <Link
                href="/"
<<<<<<< HEAD
                className={`px-5 py-3 font-bold text-sm transition-all duration-500 rounded-xl relative group ${isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                  }`}
=======
                className={`px-5 py-3 font-bold text-sm transition-all duration-500 rounded-xl relative group ${
                  isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                }`}
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
              >
                <span className="relative z-10">Home</span>
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-100 to-accent-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              </Link>

              <Link
                href="/about"
<<<<<<< HEAD
                className={`px-5 py-3 font-bold text-sm transition-all duration-500 rounded-xl relative group ${isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                  }`}
=======
                className={`px-5 py-3 font-bold text-sm transition-all duration-500 rounded-xl relative group ${
                  isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                }`}
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
              >
                <span className="relative z-10">About</span>
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-100 to-accent-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              </Link>

              {/* Services Dropdown */}
              <div className="relative group">
<<<<<<< HEAD
                <button className={`px-5 py-3 font-bold text-sm transition-all duration-500 flex items-center gap-1 rounded-xl ${isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                  }`}>
=======
                <button className={`px-5 py-3 font-bold text-sm transition-all duration-500 flex items-center gap-1 rounded-xl ${
                  isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                }`}>
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
                  Services
                  <FaChevronDown className="w-3 h-3 transform group-hover:rotate-180 transition-transform duration-500" />
                </button>
                <div className="absolute left-0 mt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  <div className="bg-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] py-3 border border-primary-100/50 overflow-hidden">
                    {services.map((service, index) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        className="block px-5 py-3.5 text-dark-100 hover:text-primary-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-accent-50 transition-all duration-300 text-sm font-semibold relative group/item"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <span className="relative z-10">{service.name}</span>
                        <span className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-600 to-accent-600 transform scale-y-0 group-hover/item:scale-y-100 transition-transform duration-300 origin-top"></span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
<<<<<<< HEAD
                className={`px-5 py-3 font-bold text-sm transition-all duration-500 rounded-xl relative group ${isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                  }`}
=======
                className={`px-5 py-3 font-bold text-sm transition-all duration-500 rounded-xl relative group ${
                  isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white hover:text-accent-400 hover:bg-white/10 drop-shadow-sm'
                }`}
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
              >
                <span className="relative z-10">Contact</span>
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-100 to-accent-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+923211193183"
<<<<<<< HEAD
                className={`flex items-center gap-2 px-5 py-3 font-bold text-sm transition-all duration-500 border-2 rounded-xl relative overflow-hidden group ${isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 border-primary-200 hover:border-primary-400 hover:shadow-[0_8px_24px_rgba(3,105,161,0.15)]'
                    : 'text-white hover:text-white border-white/40 hover:border-white/60 hover:shadow-[0_8px_24px_rgba(255,255,255,0.2)] drop-shadow-lg'
                  }`}
=======
                className={`flex items-center gap-2 px-5 py-3 font-bold text-sm transition-all duration-500 border-2 rounded-xl relative overflow-hidden group ${
                  isScrolled || forceScrolled
                    ? 'text-dark-100 hover:text-primary-700 border-primary-200 hover:border-primary-400 hover:shadow-[0_8px_24px_rgba(3,105,161,0.15)]'
                    : 'text-white hover:text-white border-white/40 hover:border-white/60 hover:shadow-[0_8px_24px_rgba(255,255,255,0.2)] drop-shadow-lg'
                }`}
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
              >
                <FaPhone className="text-sm relative z-10 group-hover:animate-pulse" />
                <span className="relative z-10">0321-1193183</span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary-50 to-accent-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              </a>
              <a
                href="https://wa.me/923211193183"
                target="_blank"
                rel="noopener noreferrer"
                className="relative bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-[0_8px_24px_rgba(217,119,6,0.3)] hover:shadow-[0_12px_32px_rgba(217,119,6,0.5)] transform hover:scale-105 transition-all duration-500 overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <FaWhatsapp className="text-lg relative z-10 group-hover:rotate-12 transition-transform duration-500" />
                <span className="relative z-10">Book Now</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Button - Floating */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-5 right-5 z-50 p-3.5 bg-gradient-to-br from-primary-700 to-primary-900 text-white rounded-2xl shadow-[0_8px_32px_rgba(3,105,161,0.4)] hover:shadow-[0_12px_40px_rgba(3,105,161,0.6)] transition-all duration-300 hover:scale-110 active:scale-95 backdrop-blur-xl"
        aria-label="Toggle menu"
      >
        <div className="relative w-6 h-6 flex items-center justify-center">
          {isMobileMenuOpen ? (
            <FaTimes className="text-xl absolute transition-all duration-300 rotate-90" />
          ) : (
            <FaBars className="text-xl absolute transition-all duration-300" />
          )}
        </div>
      </button>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fade-in"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed top-0 right-0 h-full w-[280px] bg-white z-50 lg:hidden shadow-2xl animate-slide-in-right">
          <div className="h-full overflow-y-auto">
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-primary-100">
              <div className="flex items-center">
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
              <button
                onClick={closeMobileMenu}
                className="p-2 text-dark-100 hover:text-primary-700"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>

            {/* Mobile Menu Content */}
            <div className="p-6 space-y-2">
              <Link
                href="/"
                className="block px-4 py-3 text-dark-50 hover:text-primary-700 hover:bg-primary-50 font-semibold rounded-lg transition-all duration-200"
                onClick={closeMobileMenu}
              >
                Home
              </Link>

              <Link
                href="/about"
                className="block px-4 py-3 text-dark-50 hover:text-primary-700 hover:bg-primary-50 font-semibold rounded-lg transition-all duration-200"
                onClick={closeMobileMenu}
              >
                About
              </Link>

              <div className="border-t border-primary-100 pt-4 mt-4">
                <p className="px-4 py-2 text-xs font-bold text-dark-300 uppercase tracking-wider">Services</p>
                <div className="space-y-1">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block px-4 py-3 text-dark-100 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-all duration-200"
                      onClick={closeMobileMenu}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="block px-4 py-3 text-dark-50 hover:text-primary-700 hover:bg-primary-50 font-semibold rounded-lg transition-all duration-200"
                onClick={closeMobileMenu}
              >
                Contact
              </Link>

              <Link
                href="/booking"
                className="block bg-gradient-to-r from-primary-700 to-primary-800 text-white text-center py-3.5 rounded-lg font-bold hover:shadow-xl transition-all duration-300 mt-4"
                onClick={closeMobileMenu}
              >
                Book Appointment
              </Link>

              <div className="flex flex-col gap-3 pt-6 border-t border-primary-100 mt-6">
                <a
                  href="tel:+923211193183"
                  className="flex items-center justify-center gap-2 px-4 py-3 text-dark-50 font-semibold border-2 border-primary-300 rounded-lg hover:border-primary-500 transition-all duration-200"
                >
                  <FaPhone className="text-sm" />
                  <span>0321-1193183</span>
                </a>
                <a
                  href="https://wa.me/923211193183"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-lg font-bold shadow-lg"
                >
                  <FaWhatsapp className="text-lg" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
