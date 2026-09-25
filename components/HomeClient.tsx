'use client'

import { useState, useEffect, Suspense } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'

import { OptimizedFadeIn, OptimizedScaleIn } from '@/components/OptimizedAnimations'
import { FaStar, FaCheckCircle, FaShieldAlt, FaClock, FaAward, FaCar, FaTools, FaCouch, FaTint, FaUser, FaPhone, FaMapMarkerAlt, FaCalendar, FaWhatsapp, FaFire, FaTimes, FaChevronLeft, FaChevronRight } from '@/lib/icons'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import Portal from '@/components/Portal'
import { blurDataURL } from '@/lib/placeholder-blur'
import { serviceAreas } from '@/lib/serviceAreas'

// Lazy load non-critical components with skeleton loading states (prevents CLS)
const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: true,
  loading: () => <div className="h-64 bg-gray-100 animate-pulse" aria-label="Loading footer" />
})
const CTASection = dynamic(() => import('@/components/CTASection'), {
  ssr: false,
  loading: () => null
})
const LiveBookingNotification = dynamic(() => import('@/components/LiveBookingNotification'), {
  ssr: false,
  loading: () => null
})
const TrustBadges = dynamic(() => import('@/components/TrustBadges'), {
  ssr: false,
  loading: () => null
})
const CountdownTimer = dynamic(() => import('@/components/CountdownTimer'), {
  ssr: false,
  loading: () => null
})
const BookingForm = dynamic(() => import('@/components/BookingForm'), {
  ssr: false,
  loading: () => <div className="min-h-[500px] bg-white/95 backdrop-blur-2xl rounded-3xl flex items-center justify-center"><p>Loading booking form...</p></div>
})

interface FormData {
  service: string
  vehicleType: string
  name: string
  phone: string
  address: string
  date: string
  time: string
}

export default function HomeClient() {
  // useSmoothScroll()
  // Transformation gallery states
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState('')
  const [lightboxScrollY, setLightboxScrollY] = useState(0)
  const transformationImages = [
    {
      src: '/images/Ceramic coating_autogloss.png',
      title: 'Ceramic Coating',
      description: 'Professional ceramic protection for long-lasting shine'
    },
    {
      src: '/images/Compound Polish_autogloss.png',
      title: 'Compound Polish',
      description: 'Paint correction to remove swirls and scratches'
    },
    {
      src: '/images/DETILING_AUTOGLOSS.png',
      title: 'Auto Detailing',
      description: 'Detailed cleaning for interior and exterior'
    },
    {
      src: '/images/Fabric and Carpet Cleaning.jpg',
      title: 'Fabric & Carpet Cleaning',
      description: 'Deep cleaning for fresh and hygienic interiors'
    },
    {
      src: '/images/Headlights Restoration.jpg',
      title: 'Headlight Restoration',
      description: 'Restore clarity and brightness to foggy headlights'
    },
    {
      src: '/images/Trims and Tyres Restoration.jpg',
      title: 'Trim & Tire Restoration',
      description: 'Bring back the deep black look to plastic and rubber'
    }
  ]

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    service: '',
    vehicleType: '',
    name: '',
    phone: '',
    address: '',
    date: '',
    time: ''
  });

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % transformationImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [transformationImages.length])

  const openLightbox = (imageSrc: string) => {
    setLightboxScrollY(window.scrollY)
    setLightboxImage(imageSrc)
    setIsLightboxOpen(true)
    // Lock body scroll when lightbox is open
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setIsLightboxOpen(false)
    setLightboxImage('')
    // Restore body scroll
    document.body.style.overflow = ''
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % transformationImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + transformationImages.length) % transformationImages.length)
  }

  const totalSteps = 4

  const vehicleTypes = ['Sedan', 'SUV', 'Hatchback', 'Luxury']

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ]

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    setCurrentStep(currentStep - 1)
  }

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return formData.service !== '' && formData.vehicleType !== ''
      case 2:
        return formData.name !== '' && formData.phone !== ''
      case 3:
        return formData.address !== '' && formData.date !== ''
      case 4:
        return formData.time !== ''
      default:
        return true
    }
  }

  const handleSubmit = () => {
    if (validateCurrentStep()) {
      const message = `Hi AutoGloss! I want to book:\n\nService: ${formData.service}\nVehicle: ${formData.vehicleType}\nName: ${formData.name}\nPhone: ${formData.phone}\nAddress: ${formData.address}\nDate: ${formData.date}\nTime: ${formData.time}`
      const whatsappUrl = `https://wa.me/923211193183?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
    }
  }

  const progressPercentage = (currentStep / totalSteps) * 100

  const testimonials = [
    {
      name: "Ahmed Khan",
      service: "Signature Detail",
      text: "AutoGloss transformed my 5-year-old car to look brand new. The attention to detail is incredible.",
      location: "Lahore",
      rating: 5,
      image: "A"
    },
    {
      name: "Sara Ali",
      service: "Premium Detail",
      text: "Professional service at a great price. The interior looks spotless and paint shine is amazing.",
      location: "Gulberg, Lahore",
      rating: 5,
      image: "S"
    },
    {
      name: "Bilal Hassan",
      service: "Ceramic Protection",
      text: "Best ceramic coating in Lahore. The team is punctual, professional, and delivers exceptional results.",
      location: "Johar Town, Lahore",
      rating: 5,
      image: "B"
    },
    {
      name: "Fatima Malik",
      service: "Signature Detail",
      text: "Absolutely worth every penny! My car's paint now shines like it just came from the showroom.",
      location: "Model Town, Lahore",
      rating: 5,
      image: "F"
    },
    {
      name: "Usman Tariq",
      service: "Premium Detail",
      text: "Amazing paint correction work. They removed all the swirl marks and scratches. Highly recommended!",
      location: "Bahria Town, Lahore",
      rating: 5,
      image: "U"
    },
    {
      name: "Ayesha Noor",
      service: "Signature Detail",
      text: "Complete transformation! The interior deep clean and engine bay detailing was incredible.",
      location: "Cantt, Lahore",
      rating: 5,
      image: "A"
    },
    {
      name: "Hassan Raza",
      service: "Ceramic Protection",
      text: "Very professional team! The mirror-like finish they achieved is beyond my expectations.",
      location: "Garden Town, Lahore",
      rating: 5,
      image: "H"
    },
    {
      name: "Zainab Ahmed",
      service: "Basic Refresh",
      text: "Fast, efficient, and thorough. The mobile service is so convenient. Will definitely use again!",
      location: "Wapda Town, Lahore",
      rating: 5,
      image: "Z"
    }
  ]

  // 4-Tier Pricing Packages
  const packages = [
    {
      tier: 'entry',
      emoji: '🟢',
      name: 'Basic Refresh',
      tagline: 'Perfect for a quick shine',
      price: '2,999',
      originalPrice: null,
      color: 'from-emerald-500 to-emerald-600',
      borderColor: 'border-emerald-400',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
      badge: null,
      features: [
        'Exterior wash + wax',
        'Interior vacuum + wipe',
        'Tire shine',
        'Dashboard polish'
      ],
      href: '/services/car-wash-lahore',
      position: 'Competes with cheap car washes — but looks way more professional'
    },
    {
      tier: 'core',
      emoji: '🔵',
      name: 'Signature Detail',
      tagline: 'Complete car transformation',
      price: '5,999',
      originalPrice: null,
      color: 'from-primary-600 to-primary-700',
      borderColor: 'border-primary-500',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-700',
      badge: '🔥 MOST BOOKED',
      features: [
        'Deep exterior wash',
        'Interior deep cleaning',
        'Engine bay cleaning',
        'Single-stage polish (shine boost)',
        'Tire + trim restoration'
      ],
      href: '/services/car-detailing',
      position: '60–70% of customers choose this package'
    },
    {
      tier: 'upsell',
      emoji: '🟣',
      name: 'Premium Detail',
      tagline: 'Showroom finish at your doorstep',
      price: '8,999',
      originalPrice: null,
      color: 'from-purple-600 to-purple-700',
      borderColor: 'border-purple-400',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      badge: null,
      features: [
        'Everything in Signature Detail',
        '2–3 step compound polish',
        'Swirl removal (visible difference)',
        'Interior shampoo (seats + carpets)',
        'Plastic restoration'
      ],
      href: '/services/compound-polish-lahore',
      position: 'Where your real margins shine'
    },
    {
      tier: 'authority',
      emoji: '🟡',
      name: 'Ceramic Protection',
      tagline: '1-Year Shine Guarantee',
      price: '14,999 – 18,999',
      originalPrice: null,
      color: 'from-amber-500 to-amber-600',
      borderColor: 'border-amber-400',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
      badge: '🛡️ 1-YEAR GUARANTEE',
      features: [
        'Full premium detailing',
        'Paint correction',
        '1-year ceramic coating',
        'Glass coating',
        'Hydrophobic finish'
      ],
      href: '/services/ceramic-coating',
      position: 'The authority package — builds premium brand perception'
    }
  ]

  // Updated booking services to match new packages
  const bookingServices = [
    { name: 'Basic Refresh', price: 'Rs. 2,999', popular: false },
    { name: 'Signature Detail', price: 'Rs. 5,999', popular: true },
    { name: 'Premium Detail', price: 'Rs. 8,999', popular: false },
    { name: 'Ceramic Protection', price: 'Rs. 14,999+', popular: false },
  ]


  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Live Booking Notifications */}
      <LiveBookingNotification />


      {/* Hero Section */}
      <section className="pt-20 pb-12 md:pt-28 md:pb-16 lg:pt-32 lg:pb-20 relative overflow-hidden min-h-screen flex items-center">
        {/* Background Image with Overlay - Optimized for LCP */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/autogloss.pk.jpg"
            alt="AutoGloss Car Detailing - Premium Mobile Service in Lahore"
            fill
            className="object-cover brightness-110"
            sizes="100vw"
            priority
            quality={75}
            placeholder="blur"
            blurDataURL={blurDataURL.hero}
          />
          {/* Lighter Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-primary-800/45 to-primary-900/40"></div>
        </div>

        {/* Background Pattern - Reduced opacity */}
        <div className="absolute inset-0 opacity-5 z-[1]">
          <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-accent-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-primary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-apple relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-center">

            {/* Hero Content */}
            <OptimizedFadeIn direction="up" delay={0.1}>
              <div className="space-y-4 md:space-y-5 lg:space-y-6 text-center lg:text-left max-w-full">
                <div className="inline-block px-4 py-1.5 bg-accent-400 text-dark-50 rounded-full text-xs md:text-sm font-bold mb-2 shadow-lg">
                  ⚡ #1 Car Detailing in Lahore
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
                  Premium detailing, <span className="text-accent-400 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">at your doorstep</span>
                </h1>

                <p className="text-base md:text-xl lg:text-2xl text-white leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-medium max-w-2xl mx-auto lg:mx-0">
                  Premium car detailing at your doorstep — without premium prices. Professional care that makes your vehicle look extraordinary.
                </p>

                {/* Trust Indicators */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-4 pt-2 text-xs md:text-sm text-white">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-lg border border-white/30">
                    <FaCheckCircle className="text-accent-400" />
                    <span className="font-semibold">500+ Customers</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-lg border border-white/30">
                    <FaStar className="text-accent-400" />
                    <span className="font-semibold">4.9 Rating</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-lg border border-white/30">
                    <FaShieldAlt className="text-accent-400" />
                    <span className="font-semibold">Guaranteed</span>
                  </div>
                </div>



                {/* CTA Buttons - WhatsApp Dominant */}
                <div className="flex flex-col gap-3 pt-4">
                  <a
                    href={`https://wa.me/923211193183?text=${encodeURIComponent("Hi AutoGloss! I'd like to book car detailing at my place. My area in Lahore is: ")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#25D366] to-[#20BA59] hover:from-[#20BA59] hover:to-[#1BA84E] text-white px-8 py-5 rounded-xl font-bold text-base md:text-lg shadow-2xl hover:shadow-[0_20px_50px_rgba(37,211,102,0.5)] hover:scale-105 transition-all duration-300 border-2 border-[#1BA84E] relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                    <FaWhatsapp className="text-2xl md:text-3xl relative z-10" />
                    <div className="text-left relative z-10">
                      <div className="text-lg md:text-xl font-bold">Book via WhatsApp</div>
                      <div className="text-xs md:text-sm opacity-90">Get instant confirmation</div>
                    </div>
                  </a>
                  <a
                    href="tel:+923211193183"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold text-sm md:text-base shadow-lg hover:scale-105 transition-all duration-300 border border-white/30 backdrop-blur-sm"
                  >
                    <FaPhone className="text-sm" />
                    <span>Or Call: 0321-1193183</span>
                  </a>
                </div>

                <div className="pt-2 hidden lg:block">
                  <Link href="/about" className="text-primary-200 hover:text-white font-medium transition-colors inline-flex items-center gap-2">
                    <span>Learn more about us</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </OptimizedFadeIn>

            {/* Progressive Booking Form */}
            <OptimizedScaleIn delay={0.2}>
              <Suspense fallback={<div className="min-h-[500px] bg-white/95 backdrop-blur-2xl rounded-3xl flex items-center justify-center"><p>Loading booking form...</p></div>}>
                <BookingForm services={bookingServices} />
              </Suspense>
            </OptimizedScaleIn>
          </div>
        </div>

        {/* Subtle Background */}
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-100 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-100 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* ===== 4-TIER PRICING PACKAGES ===== */}
      <section className="section-spacing bg-primary-50" id="services">
        <div className="container-apple">
          <div className="text-center mb-6 md:mb-10 space-y-3 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-accent-100 to-primary-100 rounded-full mb-2">
              <span className="text-sm font-bold text-primary-900">Our Packages</span>
            </div>
            <h2 className="subheading-apple">Choose Your Package</h2>
            <p className="text-base md:text-lg text-primary-600">
              From a quick refresh to full ceramic protection — we've got you covered
            </p>
            <p className="text-sm text-primary-500 italic">
              * Prices may vary according to the size and condition of vehicle
            </p>
            <Link href="/car-detailing-price-lahore/" className="inline-block text-sm font-semibold text-primary-700 hover:text-primary-900 underline underline-offset-4">
              See the full car detailing price list →
            </Link>
          </div>

          {/* Mobile: Horizontal Scroll */}
          <div className="lg:hidden -mx-4 sm:-mx-6">
            <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 sm:px-6">
              {packages.map((pkg, index) => (
                <div
                  key={index}
                  className={`relative flex-shrink-0 w-[300px] snap-center bg-white rounded-3xl shadow-apple p-6 border-2 ${pkg.tier === 'core' ? 'border-primary-500 shadow-[0_8px_40px_rgba(10,61,145,0.2)]' : pkg.borderColor}`}
                >
                  {/* Badge */}
                  {pkg.badge && (
                    <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white shadow-lg whitespace-nowrap ${pkg.tier === 'core' ? 'bg-gradient-to-r from-red-500 to-orange-500 animate-pulse' : 'bg-gradient-to-r from-amber-500 to-amber-600'}`}>
                      {pkg.badge}
                    </div>
                  )}

                  <div className="space-y-4 pt-2">
                    {/* Header */}
                    <div className="text-center">
                      <span className="text-2xl">{pkg.emoji}</span>
                      <h3 className="text-xl font-bold text-primary-900 mt-1">{pkg.name}</h3>
                      <p className="text-xs text-primary-500 mt-1">{pkg.tagline}</p>
                    </div>

                    {/* Price */}
                    <div className="text-center py-3 border-y border-primary-100">
                      {pkg.originalPrice && (
                        <p className="text-sm text-red-400 line-through mb-1">Rs. {pkg.originalPrice}</p>
                      )}
                      <p className="text-3xl font-bold text-primary-900">Rs. {pkg.price}</p>
                      {pkg.originalPrice && (
                        <div className="inline-block mt-1 px-2 py-0.5 bg-red-50 border border-red-200 rounded-full">
                          <span className="text-xs font-bold text-red-600">20% OFF Today</span>
                        </div>
                      )}
                    </div>

                    {/* Features */}
                    <ul className="space-y-2.5 text-sm text-primary-700">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <FaCheckCircle className={`${pkg.textColor} mt-0.5 flex-shrink-0`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Product Brands */}
                    <div className="pt-3 border-t border-primary-100">
                      <p className="text-[10px] font-semibold text-primary-400 uppercase tracking-wider mb-2 text-center">Products We Use</p>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-[10px] font-black text-primary-700 bg-primary-50 px-2 py-1 rounded">SOFT99</span>
                        <span className="text-[10px] font-black text-red-600 bg-red-50 px-2 py-1 rounded">Meguiar&apos;s</span>
                        <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded">SONAX</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <a
                      href={`https://wa.me/923211193183?text=${encodeURIComponent(`Hi! I'm interested in the ${pkg.name} package (Rs. ${pkg.price}). Please share more details.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block w-full text-center py-3 rounded-xl font-bold text-white bg-gradient-to-r ${pkg.color} hover:shadow-lg hover:scale-[1.02] transition-all duration-300`}
                    >
                      <FaWhatsapp className="inline mr-2" />
                      Book on WhatsApp
                    </a>

                    {/* View Details */}
                    <Link href={pkg.href} className="block text-center text-sm text-primary-500 hover:text-primary-700 font-medium transition-colors">
                      View full details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {packages.map((_, index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-primary-400"></div>
              ))}
            </div>
          </div>

          {/* Desktop: 4-Column Grid */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl p-6 border-2 transition-all duration-300 hover:-translate-y-2 ${
                  pkg.tier === 'core'
                    ? 'border-primary-500 shadow-[0_8px_40px_rgba(10,61,145,0.2)] scale-[1.03] z-10'
                    : `${pkg.borderColor} shadow-apple hover:shadow-apple-xl`
                }`}
              >
                {/* Badge */}
                {pkg.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg whitespace-nowrap ${pkg.tier === 'core' ? 'bg-gradient-to-r from-red-500 to-orange-500 animate-pulse' : 'bg-gradient-to-r from-amber-500 to-amber-600'}`}>
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-4 pt-2">
                  {/* Header */}
                  <div className="text-center">
                    <span className="text-2xl">{pkg.emoji}</span>
                    <h3 className="text-lg font-bold text-primary-900 mt-1">{pkg.name}</h3>
                    <p className="text-xs text-primary-500 mt-1">{pkg.tagline}</p>
                  </div>

                  {/* Price */}
                  <div className="text-center py-3 border-y border-primary-100">
                    {pkg.originalPrice && (
                      <p className="text-sm text-red-400 line-through mb-1">Rs. {pkg.originalPrice}</p>
                    )}
                    <p className={`font-bold text-primary-900 ${pkg.tier === 'authority' ? 'text-xl' : 'text-2xl'}`}>Rs. {pkg.price}</p>
                    {pkg.originalPrice && (
                      <div className="inline-block mt-1 px-2 py-0.5 bg-red-50 border border-red-200 rounded-full">
                        <span className="text-xs font-bold text-red-600">20% OFF</span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 text-sm text-primary-700 min-h-[160px]">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <FaCheckCircle className={`${pkg.textColor} mt-0.5 flex-shrink-0 text-xs`} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Product Brands */}
                  <div className="pt-3 border-t border-primary-100">
                    <p className="text-[10px] font-semibold text-primary-400 uppercase tracking-wider mb-2 text-center">Products We Use</p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-[10px] font-black text-primary-700 bg-primary-50 px-1.5 py-0.5 rounded">SOFT99</span>
                      <span className="text-[10px] font-black text-red-600 bg-red-50 px-1.5 py-0.5 rounded">Meguiar&apos;s</span>
                      <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">SONAX</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/923211193183?text=${encodeURIComponent(`Hi! I'm interested in the ${pkg.name} package (Rs. ${pkg.price}). Please share more details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full text-center py-3 rounded-xl font-bold text-white bg-gradient-to-r ${pkg.color} hover:shadow-lg hover:scale-[1.02] transition-all duration-300 text-sm`}
                  >
                    <FaWhatsapp className="inline mr-1.5" />
                    Book on WhatsApp
                  </a>

                  {/* View Details */}
                  <Link href={pkg.href} className="block text-center text-xs text-primary-500 hover:text-primary-700 font-medium transition-colors">
                    View full details →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Price Anchoring Note */}
          <div className="text-center mt-8">
            <p className="text-sm text-primary-600 font-medium">
              💡 Not sure which one? <span className="font-bold text-primary-800">Signature Detail</span> is our most popular choice — perfect balance of value and results
            </p>
          </div>


        </div>
      </section>

      {/* ===== OFFERS SECTION ===== */}
      <section className="section-spacing bg-gradient-to-b from-white to-primary-50">
        <div className="container-apple">
          <div className="text-center mb-8 md:mb-12 space-y-3 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-red-100 to-amber-100 rounded-full mb-2">
              <span className="text-sm font-bold text-red-800">💥 Special Offers</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-900 tracking-tight">
              Deals You Can&apos;t Miss
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {/* First-Time Customer */}
            <div className="bg-white rounded-2xl p-6 shadow-apple border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-apple-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-2xl">🎁</span>
                </div>
                <h3 className="text-lg font-bold text-primary-900">New Customer?</h3>
                <p className="text-sm text-primary-600 leading-relaxed">
                  Get <span className="font-bold text-emerald-600">FREE engine bay cleaning</span> with your first booking
                </p>
                <div className="pt-3 border-t border-primary-100">
                  <p className="text-xs text-primary-500">Worth Rs. 1,500 — on us!</p>
                </div>
              </div>
            </div>

            {/* Combo Offer */}
            <div className="bg-white rounded-2xl p-6 shadow-apple border-2 border-primary-200 hover:border-primary-400 hover:shadow-apple-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="text-lg font-bold text-primary-900">Combo Offer</h3>
                <p className="text-sm text-primary-600 leading-relaxed">
                  Detailing + Headlight Restoration = <span className="font-bold text-primary-700">Rs. 1,000 OFF</span>
                </p>
                <div className="pt-3 border-t border-primary-100">
                  <p className="text-xs text-primary-500">High conversion deal</p>
                </div>
              </div>
            </div>

            {/* Weekday Filler */}
            <div className="bg-white rounded-2xl p-6 shadow-apple border-2 border-purple-200 hover:border-purple-400 hover:shadow-apple-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-2xl">📅</span>
                </div>
                <h3 className="text-lg font-bold text-primary-900">Weekday Deal</h3>
                <p className="text-sm text-primary-600 leading-relaxed">
                  Mon–Wed: <span className="font-bold text-purple-600">Rs. 1,000 OFF</span> on Premium Packages
                </p>
                <div className="pt-3 border-t border-primary-100">
                  <p className="text-xs text-primary-500">Limited weekday slots</p>
                </div>
              </div>
            </div>

            {/* Referral Loop */}
            <div className="bg-white rounded-2xl p-6 shadow-apple border-2 border-amber-200 hover:border-amber-400 hover:shadow-apple-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <span className="text-2xl">👥</span>
                </div>
                <h3 className="text-lg font-bold text-primary-900">Refer & Save</h3>
                <p className="text-sm text-primary-600 leading-relaxed">
                  Refer a friend → <span className="font-bold text-amber-600">BOTH get Rs. 500 off</span>
                </p>
                <div className="pt-3 border-t border-primary-100">
                  <p className="text-xs text-primary-500">Unlimited referrals</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <a
              href="https://wa.me/923211193183?text=Hi! I'd like to know more about your current offers and deals."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#25D366] to-[#20BA59] hover:from-[#20BA59] hover:to-[#1BA84E] text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
              <span>Claim an Offer</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS WE TRUST ===== */}
      <section className="py-10 md:py-14 bg-white">
        <div className="container-apple">
          <div className="text-center mb-8">
            <p className="text-sm font-bold text-primary-500 uppercase tracking-widest mb-2">Products We Trust</p>
            <h3 className="text-xl md:text-2xl font-bold text-primary-900">We Only Use World-Class Detailing Products</h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {/* Soft99 */}
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl flex items-center justify-center shadow-apple group-hover:shadow-apple-lg group-hover:scale-110 transition-all duration-300 border border-primary-200">
                <span className="text-2xl md:text-3xl font-black text-primary-800 tracking-tight">SOFT99</span>
              </div>
              <span className="text-xs font-semibold text-primary-500">Japan</span>
            </div>
            {/* Meguiar's */}
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl flex items-center justify-center shadow-apple group-hover:shadow-apple-lg group-hover:scale-110 transition-all duration-300 border border-red-200">
                <span className="text-xl md:text-2xl font-black text-red-700 tracking-tight text-center leading-tight">Meguiar&apos;s</span>
              </div>
              <span className="text-xs font-semibold text-primary-500">USA</span>
            </div>
            {/* Sonax */}
            <div className="flex flex-col items-center gap-2 group">
              <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl flex items-center justify-center shadow-apple group-hover:shadow-apple-lg group-hover:scale-110 transition-all duration-300 border border-amber-200">
                <span className="text-2xl md:text-3xl font-black text-amber-700 tracking-tight">SONAX</span>
              </div>
              <span className="text-xs font-semibold text-primary-500">Germany</span>
            </div>
          </div>
          <p className="text-center text-sm text-primary-500 mt-6">
            Professional-grade products for professional results — no cheap alternatives
          </p>
        </div>
      </section>

      {/* Transformation Gallery */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-white to-primary-50">
        <div className="container-apple">
          {/* Section Header */}
          <div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full mb-3">
              <span className="text-sm font-bold text-primary-900">Our Work</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-900 tracking-tight mb-3">
              See The Transformation
            </h2>
            <p className="text-sm md:text-base text-primary-600">
              Real results from real customers - tap any image to view full size
            </p>
          </div>

          {/* Image Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
            {transformationImages.map((image, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => openLightbox(image.src)}
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={75}
                  placeholder="blur"
                  blurDataURL={blurDataURL.transformation}
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-lg font-bold mb-1">{image.title}</h3>
                  <p className="text-sm text-white/80">{image.description}</p>
                </div>

                {/* View Icon */}
                <div className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-lg">🔍</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-8 md:mt-12">
            <a
              href="https://wa.me/923211193183"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
              <span>Get Your Transformation</span>
            </a>
          </div>
        </div>

        {/* Lightbox Modal - Uses absolute positioning with scroll offset to fix transform stacking context issue */}
        {isLightboxOpen && (
          <div
            className="z-[9999] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
            style={{
              position: 'absolute',
              top: lightboxScrollY,
              left: 0,
              width: '100vw',
              height: '100vh'
            }}
          >
            {/* Close Button - Top Right of Viewport */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                closeLightbox()
              }}
              className="absolute top-4 right-4 z-[10000] w-12 h-12 bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center text-white text-2xl transition-all duration-300 backdrop-blur-sm border border-white/40 shadow-lg"
              aria-label="Close lightbox"
            >
              <FaTimes />
            </button>

            {/* Image Container - Centered in Viewport */}
            <div
              className="relative flex items-center justify-center"
              style={{ width: '90vw', height: '85vh' }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImage}
                alt="Full size transformation image"
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            </div>
          </div>
        )}
      </section>

      {/* Why Choose AutoGloss - Guide-Focused */}
      <section className="section-spacing bg-white relative">
        <div className="container-apple">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-accent-100 to-primary-100 rounded-full mb-4">
              <span className="text-sm font-bold text-primary-900">Why Choose AutoGloss</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-900 mb-4 tracking-tight">
              What Makes Us Different
            </h2>
            <p className="text-base md:text-lg text-primary-600 leading-relaxed">
              We&apos;re not just another car wash. Here&apos;s how we ensure your complete satisfaction
            </p>
          </div>

          {/* Benefits - Flow Layout */}
          <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
            {/* Benefit 1 */}
            <div className="flex flex-col md:flex-row items-start gap-6 group">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <FaShieldAlt className="text-white text-3xl md:text-4xl" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-3">100% Satisfaction Guaranteed</h3>
                <p className="text-base md:text-lg text-primary-600 leading-relaxed">
                  We stand behind our work with a money-back guarantee. If you&apos;re not completely satisfied with our service, we&apos;ll make it right or refund your payment. Your happiness is our success.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="flex flex-col md:flex-row items-start gap-6 group">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <FaClock className="text-white text-3xl md:text-4xl" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-3">Mobile Service at Your Doorstep</h3>
                <p className="text-base md:text-lg text-primary-600 leading-relaxed">
                  No need to drive anywhere. We bring professional detailing equipment directly to your home or office anywhere in Lahore. Save time while we transform your car.
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="flex flex-col md:flex-row items-start gap-6 group">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-primary-700 to-primary-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <FaAward className="text-white text-3xl md:text-4xl" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-3">Expert Certified Professionals</h3>
                <p className="text-base md:text-lg text-primary-600 leading-relaxed">
                  Our team has 5+ years of professional detailing experience. Every technician is trained in the latest techniques and uses proper methods to protect your vehicle&apos;s finish.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="flex flex-col md:flex-row items-start gap-6 group">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-accent-600 to-accent-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <FaStar className="text-white text-3xl md:text-4xl" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-3">Premium Products Only</h3>
                <p className="text-base md:text-lg text-primary-600 leading-relaxed">
                  We use only world-class detailing products from Soft99, Meguiar&apos;s, and Sonax — professional-grade brands from Japan, USA, and Germany. No cheap alternatives that could damage your paint or interior.
                </p>
              </div>
            </div>
          </div>

          {/* Trust Stats Bar */}
          <div className="mt-16 md:mt-20 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Trusted by Hundreds</h3>
              <p className="text-primary-200">Real results from real customers in Lahore</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
                  <div className="text-4xl md:text-5xl font-bold text-white">500+</div>
                </div>
                <div className="text-sm md:text-base text-primary-200">Cars Detailed</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
                  <div className="text-4xl md:text-5xl font-bold text-white">4.9★</div>
                </div>
                <div className="text-sm md:text-base text-primary-200">Google Rating</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
                  <div className="text-4xl md:text-5xl font-bold text-white">5+</div>
                </div>
                <div className="text-sm md:text-base text-primary-200">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
                  <div className="text-4xl md:text-5xl font-bold text-white">100%</div>
                </div>
                <div className="text-sm md:text-base text-primary-200">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-white to-primary-50">
        <div className="container-apple">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-3">
              Why Trust AutoGloss?
            </h2>
            <p className="text-base text-primary-600 max-w-2xl mx-auto">
              We&apos;re committed to providing safe, secure, and exceptional service you can rely on
            </p>
          </div>
          <TrustBadges />
        </div>
      </section>

      {/* How It Works */}
      <section className="section-spacing bg-gradient-to-b from-white to-primary-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 md:w-72 md:h-72 bg-accent-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-apple relative z-10">
          <div className="text-center mb-8 md:mb-12 space-y-3 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full mb-2">
              <span className="text-sm font-bold text-primary-900">Simple Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-900 tracking-tight">
              How It Works
            </h2>
            <p className="text-base md:text-lg text-primary-600 leading-relaxed">
              Get your car detailed in 4 easy steps
            </p>
          </div>

          {/* Mobile: Vertical Timeline */}
          <div className="md:hidden max-w-md mx-auto">
            <div className="relative">
              {/* Vertical connecting line */}
              <div className="absolute left-8 top-12 bottom-12 w-1 bg-gradient-to-b from-primary-300 via-accent-400 to-primary-300"></div>

              <div className="space-y-8">
                {[{ "step": "1", "icon": FaPhone, "title": "Book Online", "description": "Choose your package and schedule a convenient time", "color": "from-primary-600 to-primary-700" }, { "step": "2", "icon": FaCalendar, "title": "Confirm Date", "description": "We'll confirm your booking via WhatsApp", "color": "from-accent-500 to-accent-600" }, { "step": "3", "icon": FaCar, "title": "We Come to You", "description": "Our team arrives at your doorstep with all equipment", "color": "from-primary-700 to-primary-800" }, { "step": "4", "icon": FaStar, "title": "Enjoy Results", "description": "Drive away with a car that looks brand new", "color": "from-accent-600 to-accent-700" }].map((item, index) => (
                  <div key={index} className="relative flex items-start gap-4 pl-2">
                    {/* Step circle */}
                    <div className={`relative z-10 flex-shrink-0 w-16 h-16 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <span className="text-white text-xl font-bold">{item.step}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center`}>
                          <item.icon className="text-white text-lg" />
                        </div>
                        <h3 className="text-lg font-bold text-primary-900">{item.title}</h3>
                      </div>
                      <p className="text-sm text-primary-600 leading-relaxed pl-13">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop: Horizontal Timeline with Arrows */}
          <div className="hidden md:block max-w-6xl mx-auto">
            <div className="relative">
              {/* Connecting line with gradient */}
              <div className="absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-primary-300 via-accent-400 to-primary-300"></div>

              <div className="grid grid-cols-4 gap-4">
                {[{ "step": "1", "icon": FaPhone, "title": "Book Online", "description": "Choose your package and schedule a convenient time", "color": "from-primary-600 to-primary-700" }, { "step": "2", "icon": FaCalendar, "title": "Confirm Date", "description": "We'll confirm your booking via WhatsApp", "color": "from-accent-500 to-accent-600" }, { "step": "3", "icon": FaCar, "title": "We Come to You", "description": "Our team arrives at your doorstep with all equipment", "color": "from-primary-700 to-primary-800" }, { "step": "4", "icon": FaStar, "title": "Enjoy Results", "description": "Drive away with a car that looks brand new", "color": "from-accent-600 to-accent-700" }].map((item, index) => (
                  <div key={index} className="relative text-center group">
                    {/* Step number badge */}
                    <div className={`relative z-10 w-16 h-16 mx-auto bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-white text-2xl font-bold">{item.step}</span>
                    </div>

                    {/* Icon */}
                    <div className="mt-6 mb-4">
                      <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className="text-3xl text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-primary-900 group-hover:text-primary-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-primary-600 leading-relaxed px-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Arrow indicator (except last) */}
                    {index < 3 && (
                      <div className="absolute top-16 -right-2 transform translate-x-1/2 text-accent-400 hidden lg:block">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M10 0l10 10-10 10V0z" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12 md:mt-16">
            <p className="text-primary-600 mb-4 text-base md:text-lg font-medium">Ready to get started?</p>
            <a
              href="https://wa.me/923211193183"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
              <span>Book Your Service Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-spacing bg-white" id="testimonials">
        <div className="container-apple">
          <div className="text-center mb-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-100 to-primary-100 rounded-full">
              <FaStar className="text-accent-600" />
              <span className="text-sm font-bold text-primary-900">{testimonials.length}+ Verified Reviews</span>
            </div>
            <h2 className="subheading-apple">What Customers Say</h2>
            <p className="text-lg text-primary-600">Real reviews from real customers in Lahore</p>
          </div>

          {/* Mobile: Horizontal Scroll */}
          <div className="lg:hidden -mx-4 sm:-mx-6">
            <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 sm:px-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="card-glass p-6 space-y-4 flex-shrink-0 w-[300px] snap-center"
                >
                  {/* Profile Avatar */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-apple">
                      {testimonial.image}
                    </div>
                    <div>
                      <p className="font-semibold text-primary-900 text-sm">{testimonial.name}</p>
                      <p className="text-xs text-primary-600">{testimonial.location}</p>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-amber-400 text-sm" />
                    ))}
                  </div>

                  <blockquote className="text-sm text-primary-900 leading-relaxed">
                    &quot;{testimonial.text}&quot;
                  </blockquote>

                  <div className="pt-2 border-t border-primary-200">
                    <p className="text-xs text-primary-600 font-medium">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {/* Scroll Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {testimonials.map((_, index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-primary-300"></div>
              ))}
            </div>
          </div>

          {/* Desktop: Grid */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="card-glass p-6 space-y-4 hover:translate-y-[-4px] transition-all duration-500"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Profile Avatar */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-apple">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-primary-600">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-amber-400 text-sm" />
                  ))}
                </div>

                <blockquote className="text-sm text-primary-900 leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </blockquote>

                <div className="pt-2 border-t border-primary-200">
                  <p className="text-xs text-primary-600 font-medium">
                    {testimonial.service}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Social Proof CTA */}
          <div className="text-center mt-10">
            <p className="text-primary-600 mb-4 text-lg font-semibold">Join 500+ happy customers!</p>
            <a
              href="https://wa.me/923211193183"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#25D366] to-[#20BA59] hover:from-[#20BA59] hover:to-[#1BA84E] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <FaWhatsapp className="text-2xl" />
              <span>Book Your Service Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-spacing bg-primary-50">
        <div className="container-apple">
          <div className="text-center mb-8 md:mb-10 space-y-3 max-w-3xl mx-auto">
            <h2 className="subheading-apple">We Serve All Lahore</h2>
            <p className="text-lg text-primary-600">
              Mobile doorstep detailing available across every area of Lahore
            </p>
          </div>

          <ul className="flex flex-wrap justify-center gap-2 md:gap-3">
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 border-2 border-primary-100 hover:border-primary-400 hover:shadow-apple transition-all duration-300"
              >
                <FaMapMarkerAlt className="text-primary-600 text-sm" />
                <span className="text-sm font-semibold text-primary-900">{area}</span>
              </li>
            ))}
          </ul>

          <div className="text-center mt-12">
            <p className="text-primary-600 mb-4">Don&apos;t see your area? We cover many more locations!</p>
            <a
              href="https://wa.me/923211193183"
              className="inline-flex items-center gap-2 text-primary-900 font-semibold hover:text-primary-700 transition-colors"
            >
              <FaWhatsapp className="text-[#25D366]" />
              <span>Ask if we serve your area</span>
            </a>
            <div className="mt-3">
              <Link href="/service-areas/" className="text-sm font-semibold text-primary-700 hover:text-primary-900 underline underline-offset-4">
                View all service areas →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-spacing bg-white">
        <div className="container-apple">
          <div className="text-center mb-8 md:mb-10 space-y-3 max-w-3xl mx-auto">
            <h2 className="subheading-apple">Frequently Asked Questions</h2>
            <p className="text-lg text-primary-600">
              Everything you need to know about our services
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[{ "question": "How long does a full car detailing take?", "answer": "A complete car detailing typically takes 2-3 hours depending on the vehicle's condition and size. We never rush to ensure the best results." }, { "question": "Do you come to my location?", "answer": "Yes! We are a 100% mobile doorstep service. We bring all equipment and professional products to your home or office anywhere in Lahore." }, { "question": "What payment methods do you accept?", "answer": "We accept cash, bank transfer, JazzCash, EasyPaisa, and all major credit/debit cards for your convenience." }, { "question": "Is the service guaranteed?", "answer": "Absolutely! We offer 100% satisfaction guarantee. If you're not happy with our work, we'll make it right or refund your money." }, { "question": "What products do you use?", "answer": "We use only world-class products from Soft99 (Japan), Meguiar's (USA), and Sonax (Germany) — professional-grade brands that deliver superior results without harming your vehicle." }].map((faq, index) => (
              <details
                key={index}
                className="card-apple p-6 group cursor-pointer"
              >
                <summary className="flex items-center justify-between font-semibold text-primary-900 text-lg cursor-pointer list-none">
                  <span>{faq.question}</span>
                  <FaCheckCircle className="text-primary-600 group-open:rotate-90 transition-transform duration-300" />
                </summary>
                <p className="mt-4 text-primary-600 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-primary-600 mb-4">Have more questions?</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+923211193183"
                className="inline-flex items-center gap-2 text-primary-900 font-semibold hover:text-primary-700 transition-colors"
              >
                <FaPhone className="text-primary-600" />
                <span>Call: 0321-1193183</span>
              </a>
              <span className="text-primary-400 hidden sm:inline">|</span>
              <a
                href="https://wa.me/923211193183"
                className="inline-flex items-center gap-2 text-primary-900 font-semibold hover:text-primary-700 transition-colors"
              >
                <FaWhatsapp className="text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>
  )
}
