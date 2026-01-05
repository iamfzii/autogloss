'use client'

import { useState, useEffect, Suspense } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import StructuredData from '@/components/StructuredData'
import { OptimizedFadeIn, OptimizedScaleIn } from '@/components/OptimizedAnimations'
import { FaStar, FaCheckCircle, FaShieldAlt, FaClock, FaAward, FaCar, FaTools, FaCouch, FaTint, FaUser, FaPhone, FaMapMarkerAlt, FaCalendar, FaWhatsapp, FaFire, FaTimes, FaChevronLeft, FaChevronRight } from '@/lib/icons'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
<<<<<<< HEAD
import Portal from '@/components/Portal'
=======
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad

// Lazy load non-critical components with loading optimization
const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: true,
  loading: () => null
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

export default function Home() {
  // useSmoothScroll()
  // Transformation gallery states
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState('')
<<<<<<< HEAD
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
=======
  const transformationImages = [
    {
      src: '/images/exterior-paint.jpg',
      title: 'Complete Paint Restoration',
      description: 'From oxidized paint to mirror-like finish'
    },
    {
      src: '/images/autogloss.pk.jpg',
      title: 'Full Car Detailing',
      description: 'Complete interior and exterior transformation'
    },
    {
      src: '/images/exterior-paint.jpg',
      title: 'Engine Bay Detailing',
      description: 'Professional engine cleaning and protection'
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
<<<<<<< HEAD
    setLightboxScrollY(window.scrollY)
    setLightboxImage(imageSrc)
    setIsLightboxOpen(true)
    // Lock body scroll when lightbox is open
    document.body.style.overflow = 'hidden'
=======
    setLightboxImage(imageSrc)
    setIsLightboxOpen(true)
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
  }

  const closeLightbox = () => {
    setIsLightboxOpen(false)
    setLightboxImage('')
<<<<<<< HEAD
    // Restore body scroll
    document.body.style.overflow = ''
=======
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
      service: "3-Step Car Detailing",
      text: "AutoGloss transformed my 5-year-old car to look brand new. The attention to detail is incredible.",
      location: "DHA, Lahore",
      rating: 5,
      image: "A"
    },
    {
      name: "Sara Ali",
      service: "3-Step Car Detailing",
      text: "Professional service at a great price. The interior looks spotless and paint shine is amazing.",
      location: "Gulberg, Lahore",
      rating: 5,
      image: "S"
    },
    {
      name: "Bilal Hassan",
      service: "3-Step Compound Polish",
      text: "Best compound polish in Lahore. The team is punctual, professional, and delivers exceptional results.",
      location: "Johar Town, Lahore",
      rating: 5,
      image: "B"
    },
    {
      name: "Fatima Malik",
      service: "3-Step Car Detailing",
      text: "Absolutely worth every penny! My car's paint now shines like it just came from the showroom.",
      location: "Model Town, Lahore",
      rating: 5,
      image: "F"
    },
    {
      name: "Usman Tariq",
      service: "3-Step Compound Polish",
      text: "Amazing paint correction work. They removed all the swirl marks and scratches. Highly recommended!",
      location: "Bahria Town, Lahore",
      rating: 5,
      image: "U"
    },
    {
      name: "Ayesha Noor",
      service: "3-Step Car Detailing",
      text: "Complete transformation! The interior deep clean and engine bay detailing was incredible.",
      location: "Cantt, Lahore",
      rating: 5,
      image: "A"
    },
    {
      name: "Hassan Raza",
      service: "3-Step Compound Polish",
      text: "Very professional team! The mirror-like finish they achieved is beyond my expectations.",
      location: "Garden Town, Lahore",
      rating: 5,
      image: "H"
    },
    {
      name: "Zainab Ahmed",
      service: "3-Step Car Detailing",
      text: "Fast, efficient, and thorough. The mobile service is so convenient. Will definitely use again!",
      location: "Wapda Town, Lahore",
      rating: 5,
      image: "Z"
    }
  ]

  const services = [
    {
      icon: FaCar,
      name: "3-Step Car Detailing",
      description: "Complete transformation with our proven 3-step process",
      price: "Rs. 5,000",
<<<<<<< HEAD
      features: ["Exterior Wash & Dry", "Interior Deep Clean", "Engine Bay Detailing", "Exterior Polish"],
=======
      features: ["Exterior Wash & Dry", "Interior Deep Clean", "Engine Bay Detailing", "Paint Correction"],
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
      href: "/services/car-detailing"
    },
    {
      icon: FaTools,
      name: "3-Step Compound Polish",
      description: "Professional paint restoration system",
      price: "Rs. 3,500",
      features: ["Cutting", "Polishing", "Finishing", "Mirror Gloss"],
      href: "/services/general-service"
<<<<<<< HEAD
    },
    {
      icon: FaShieldAlt,
      name: "Ceramic Coating",
      description: "Ultimate paint protection with long-lasting ceramic shield",
      price: "WhatsApp for Quote",
      features: ["9H Hardness Protection", "Hydrophobic Surface", "UV Protection", "5+ Years Durability"],
      href: "/services/ceramic-coating"
    },
    {
      icon: FaTint,
      name: "Glass Coating",
      description: "Premium glass coating for crystal clear visibility",
      price: "WhatsApp for Quote",
      features: ["Water Repellent", "Anti-Glare", "Scratch Resistant", "Enhanced Visibility"],
      href: "/services/glass-coating"
=======
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
    }
  ]

  const bookingServices = [
    {
      name: "3-Step Car Detailing",
      price: "Rs. 5,000",
      popular: true,
    },
    {
      name: "3-Step Compound Polish",
      price: "Rs. 3,500",
      popular: false,
<<<<<<< HEAD
    },
    {
      name: "Ceramic Coating",
      price: "Get Quote",
      popular: false,
    },
    {
      name: "Glass Coating",
      price: "Get Quote",
      popular: false,
=======
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
    }
  ]

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Live Booking Notifications */}
      <LiveBookingNotification />
      {/* Add page-specific structured data */}
      <StructuredData type="localBusiness" />
      <StructuredData type="faq" />

      {/* Hero Section */}
      <section className="pt-20 pb-12 md:pt-28 md:pb-16 lg:pt-32 lg:pb-20 relative overflow-hidden min-h-screen flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/autogloss.pk.jpg"
            alt="AutoGloss Car Detailing"
            fill
            className="object-cover brightness-110"
            sizes="100vw"
            priority
            quality={100}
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
                  Your car, <span className="text-accent-400 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">transformed</span>
                </h1>

                <p className="text-base md:text-xl lg:text-2xl text-white leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-medium max-w-2xl mx-auto lg:mx-0">
                  Premium detailing services in Lahore. Professional care that makes your vehicle look and feel extraordinary.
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

                {/* Limited Time Offer - Countdown */}
                <div className="bg-red-500/20 backdrop-blur-md text-white px-4 py-2.5 rounded-lg border-2 border-red-400/60 mb-3 shadow-lg shadow-red-500/20">
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-1.5">
                    <FaFire className="text-red-400 animate-pulse" />
                    <span className="text-xs md:text-sm font-semibold">Special Offer: 20% Off Today</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <span className="text-xs opacity-90">Ends in:</span>
                    <CountdownTimer />
                  </div>
                </div>

                {/* CTA Buttons - WhatsApp Dominant */}
                <div className="flex flex-col gap-3 pt-4">
                  <a
                    href="https://wa.me/923211193183"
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

<<<<<<< HEAD
      {/* Services Section */}
      <section className="section-spacing bg-primary-50" id="services">
        <div className="container-apple">
          <div className="text-center mb-6 md:mb-10 space-y-3 max-w-3xl mx-auto">
            <h2 className="subheading-apple">Our Main Services</h2>
            <p className="text-base md:text-lg text-primary-600">
              Choose from our range of professional car care services
            </p>
            <p className="text-sm text-primary-500 italic">
              * Prices may vary according to the size and condition of vehicle
            </p>
          </div>

          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden -mx-4 sm:-mx-6">
            <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 sm:px-6">
              {services.map((service, index) => (
                <Link
                  key={index}
                  href={service.href}
                  className="card-apple p-6 group flex-shrink-0 w-[300px] snap-center"
                >
                  <div className="space-y-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg">
                      <service.icon className="text-white text-2xl" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-primary-900">{service.name}</h3>
                      <p className="text-primary-600 text-sm leading-relaxed">{service.description}</p>
                    </div>

                    <div className="pt-2">
                      <p className="text-3xl font-bold text-accent-500">{service.price}</p>
                      <p className="text-xs text-primary-500 mt-1">Starting Price</p>
                    </div>

                    <ul className="space-y-2 text-sm text-primary-600">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-accent-400 rounded-full flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-primary-200">
                      <div className="inline-flex items-center gap-2 text-primary-700 font-semibold text-sm">
                        <span>View Details</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {services.map((_, index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-primary-400"></div>
              ))}
            </div>
          </div>

          {/* Desktop: Grid - 4 Services in a Row */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="card-apple p-5 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="text-white text-xl" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-primary-900">{service.name}</h3>
                    <p className="text-primary-600 text-sm leading-relaxed line-clamp-2">{service.description}</p>
                  </div>

                  <div className="pt-2">
                    <p className="text-xl font-bold text-accent-500">{service.price}</p>
                    <p className="text-xs text-primary-500 mt-0.5">Starting Price</p>
                  </div>

                  <ul className="space-y-1.5 text-sm text-primary-600">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent-400 rounded-full flex-shrink-0"></div>
                        <span className="truncate">{feature}</span>
                      </li>
                    ))}
                    {service.features.length > 3 && (
                      <li className="text-xs text-primary-400">+{service.features.length - 3} more</li>
                    )}
                  </ul>

                  <div className="pt-3 border-t border-primary-200">
                    <div className="inline-flex items-center gap-2 text-primary-700 font-semibold text-sm group-hover:text-primary-900 transition-colors">
                      <span>View Details</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Addon Services */}
          <div className="mt-16 md:mt-20">
            <div className="text-center mb-8 md:mb-10 space-y-3 max-w-3xl mx-auto">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-accent-100 to-primary-100 rounded-full mb-2">
                <span className="text-sm font-bold text-primary-900">Addon Services</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-900 tracking-tight">
                Enhance Your Service
              </h2>
              <p className="text-base md:text-lg text-primary-600">
                Add these professional services to any package for just Rs. 2,000 each
              </p>
              <p className="text-sm text-primary-500 italic">
                * Prices may vary according to the size and condition of vehicle
              </p>
            </div>

            {/* Mobile: Horizontal Scroll */}
            <div className="lg:hidden -mx-4 sm:-mx-6">
              <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 sm:px-6">
                {[{ "name": "HeadLight Restoration", "description": "Professional restoration to remove yellowing and cloudiness", "icon": "💡" }, { "name": "Trim Restoration", "description": "Restore faded plastic trims to their original black finish", "icon": "✨" }, { "name": "Fabric & Carpet Cleaning", "description": "Deep cleaning and stain removal for all fabric surfaces", "icon": "🧼" }].map((addon, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-apple p-6 border-2 border-primary-100 flex-shrink-0 w-[280px] snap-center"
                  >
                    <div className="text-center space-y-4">
                      <div className="text-5xl mb-3">{addon.icon}</div>
                      <h3 className="text-xl font-bold text-primary-900">{addon.name}</h3>
                      <p className="text-sm text-primary-600 leading-relaxed">{addon.description}</p>
                      <div className="pt-3 border-t border-primary-200">
                        <p className="text-2xl font-bold text-accent-500">Rs. 2,000</p>
                        <p className="text-xs text-primary-500 mt-1">Add to any service</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-2 mt-4">
                {[1, 2, 3].map((index) => (
                  <div key={index} className="w-2 h-2 rounded-full bg-accent-400"></div>
                ))}
              </div>
            </div>

            {/* Desktop: Grid */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[{ "name": "HeadLight Restoration", "description": "Professional restoration to remove yellowing and cloudiness", "icon": "💡" }, { "name": "Trim Restoration", "description": "Restore faded plastic trims to their original black finish", "icon": "✨" }, { "name": "Fabric & Carpet Cleaning", "description": "Deep cleaning and stain removal for all fabric surfaces", "icon": "🧼" }].map((addon, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-apple p-6 border-2 border-primary-100 hover:border-accent-400 hover:shadow-apple-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-center space-y-4">
                    <div className="text-5xl mb-3">{addon.icon}</div>
                    <h3 className="text-xl font-bold text-primary-900">{addon.name}</h3>
                    <p className="text-sm text-primary-600 leading-relaxed">{addon.description}</p>
                    <div className="pt-3 border-t border-primary-200">
                      <p className="text-2xl font-bold text-accent-500">Rs. 2,000</p>
                      <p className="text-xs text-primary-500 mt-1">Add to any service</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-primary-600 mb-4">Add these services during booking via WhatsApp</p>
              <a
                href="https://wa.me/923211193183"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-6 py-3 rounded-xl font-bold shadow-apple-lg hover:shadow-apple-xl hover:scale-105 transition-all duration-300"
              >
                <FaWhatsapp className="text-xl" />
                <span>Book with Addons</span>
              </a>
            </div>
          </div>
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

=======
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
              We're not just another car wash. Here's how we ensure your complete satisfaction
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
                  We stand behind our work with a money-back guarantee. If you're not completely satisfied with our service, we'll make it right or refund your payment. Your happiness is our success.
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
                  No need to drive to a car wash. We bring professional detailing equipment directly to your home or office in Lahore. Save time while we transform your car.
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
                  Our team has 5+ years of professional detailing experience. Every technician is trained in the latest techniques and uses proper methods to protect your vehicle's finish.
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
                <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-3">Premium Eco-Friendly Products</h3>
                <p className="text-base md:text-lg text-primary-600 leading-relaxed">
                  We use only high-quality, environmentally safe products that are gentle on your car and the planet. No harsh chemicals that could damage your paint or interior.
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
              We're committed to providing safe, secure, and exceptional service you can rely on
            </p>
          </div>
          <TrustBadges />
        </div>
      </section>

<<<<<<< HEAD
=======
      {/* Transformation Gallery with Autoplay Carousel */}
      <section className="section-spacing bg-gradient-to-b from-primary-50 to-white relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container-apple relative z-10">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-14 space-y-3 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full mb-3">
              <span className="text-sm font-bold text-primary-900">Transformation Gallery</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-900 tracking-tight">
              See The Transformation
            </h2>
            <p className="text-base md:text-lg text-primary-600">
              From dull and worn to stunning and pristine - real transformations by AutoGloss
            </p>
          </div>

          {/* Autoplay Image Carousel */}
          <div className="mb-12 md:mb-16 relative">
            <div className="relative overflow-hidden rounded-2xl">
              {/* Carousel Images */}
              <div className="relative aspect-[16/9] md:aspect-[21/9]">
                {transformationImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => openLightbox(image.src)}
                  >
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      className="object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                      sizes="100vw"
                      priority={index === 0}
                    />

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                    {/* Before/After Labels */}
                    <div className="absolute top-6 left-6 flex gap-3">
                      <span className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-2xl">BEFORE</span>
                      <span className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-2xl">AFTER</span>
                    </div>

                    {/* Click to View Full Size */}
                    <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/30">
                      <span className="text-white text-sm font-semibold">🔍 Click to View Full</span>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                      <div className="max-w-4xl">
                        <h3 className="text-2xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                          {image.title}
                        </h3>
                        <p className="text-base md:text-lg text-white/90 drop-shadow-md">
                          {image.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 z-10"
                aria-label="Previous image"
              >
                <FaChevronLeft className="text-primary-900 text-xl" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 z-10"
                aria-label="Next image"
              >
                <FaChevronRight className="text-primary-900 text-xl" />
              </button>

              {/* Carousel Indicators */}
              <div className="absolute bottom-24 left-0 right-0 flex justify-center gap-3 z-10">
                {transformationImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`transition-all duration-300 ${index === currentImageIndex ? 'w-12 h-3 bg-white' : 'w-3 h-3 bg-white/50 hover:bg-white/75'} rounded-full`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 3-Step Process - Non-Card Style */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-900 text-center mb-12">
              Our 3-Step Transformation Process
            </h3>

            {/* Timeline Style Process */}
            <div className="max-w-4xl mx-auto px-4 sm:px-0">
              {/* Step 1 */}
              <div className="relative pl-16 md:pl-12 pb-12 border-l-4 border-primary-400">
                <div className="absolute -left-[28px] md:-left-[30px] top-0 w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white text-xl md:text-2xl font-bold shadow-xl">
                  1
                </div>
                <div className="ml-2 md:ml-4">
                  <h4 className="text-xl md:text-2xl font-bold text-primary-900 mb-2 md:mb-3">Deep Cleaning</h4>
                  <p className="text-primary-600 leading-relaxed text-sm md:text-base">
                    Thorough wash, decontamination, and preparation removes all dirt, grime, and contaminants. We start with a complete pre-wash to soften dirt, followed by a pH-neutral hand wash and clay bar treatment to remove embedded contaminants.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative pl-16 md:pl-12 pb-12 border-l-4 border-accent-400">
                <div className="absolute -left-[28px] md:-left-[30px] top-0 w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center text-white text-xl md:text-2xl font-bold shadow-xl">
                  2
                </div>
                <div className="ml-2 md:ml-4">
                  <h4 className="text-xl md:text-2xl font-bold text-primary-900 mb-2 md:mb-3">Restoration</h4>
                  <p className="text-primary-600 leading-relaxed text-sm md:text-base">
                    Paint correction removes swirls, scratches, and oxidation for a flawless finish. Using professional-grade compounds and polishes, we eliminate imperfections and restore your car's paint to showroom condition.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative pl-16 md:pl-12">
                <div className="absolute -left-[28px] md:-left-[30px] top-0 w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-700 to-accent-600 rounded-full flex items-center justify-center text-white text-xl md:text-2xl font-bold shadow-xl">
                  3
                </div>
                <div className="ml-2 md:ml-4">
                  <h4 className="text-xl md:text-2xl font-bold text-primary-900 mb-2 md:mb-3">Protection</h4>
                  <p className="text-primary-600 leading-relaxed text-sm md:text-base">
                    Ceramic coating and sealant provide long-lasting protection and incredible shine. We apply premium protection products that shield your paint from UV rays, contaminants, and environmental damage for months.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-800 to-accent-900"></div>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-400 rounded-full blur-3xl"></div>
            </div>

            <div className="relative p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Transform Your Car Today
              </h3>
              <p className="text-primary-200 text-base md:text-lg mb-8 max-w-2xl mx-auto">
                Experience the same stunning results - book your transformation now
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/923211193183"
                  className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA59] text-white px-8 py-4 rounded-xl font-bold shadow-2xl hover:shadow-[0_20px_60px_rgba(37,211,102,0.4)] hover:scale-105 transition-all duration-300"
                >
                  <FaWhatsapp className="text-2xl" />
                  <span>Book via WhatsApp</span>
                </a>
                <Link
                  href="/services/car-detailing"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold backdrop-blur-sm border border-white/30 hover:scale-105 transition-all duration-300"
                >
                  <span>View Full Service</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {isLightboxOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-2xl transition-all duration-300"
              aria-label="Close lightbox"
            >
              <FaTimes />
            </button>
            <div className="relative max-w-7xl w-full h-full flex items-center justify-center">
              <Image
                src={lightboxImage}
                alt="Full size transformation image"
                fill
                className="object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        )}
      </section>

      {/* Services Section */}
      <section className="section-spacing bg-primary-50" id="services">
        <div className="container-apple">
          <div className="text-center mb-6 md:mb-10 space-y-3 max-w-3xl mx-auto">
            <h2 className="subheading-apple">Our Main Services</h2>
            <p className="text-base md:text-lg text-primary-600">
              Choose from our range of professional car care services
            </p>
          </div>

          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden -mx-4 sm:-mx-6">
            <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 sm:px-6">
              {services.map((service, index) => (
                <Link
                  key={index}
                  href={service.href}
                  className="card-apple p-6 group flex-shrink-0 w-[300px] snap-center"
                >
                  <div className="space-y-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg">
                      <service.icon className="text-white text-2xl" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-primary-900">{service.name}</h3>
                      <p className="text-primary-600 text-sm leading-relaxed">{service.description}</p>
                    </div>

                    <div className="pt-2">
                      <p className="text-3xl font-bold text-accent-500">{service.price}</p>
                      <p className="text-xs text-primary-500 mt-1">Fixed Package Price</p>
                    </div>

                    <ul className="space-y-2 text-sm text-primary-600">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-accent-400 rounded-full flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-primary-200">
                      <div className="inline-flex items-center gap-2 text-primary-700 font-semibold text-sm">
                        <span>View Details</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {services.map((_, index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-primary-400"></div>
              ))}
            </div>
          </div>

          {/* Desktop: Grid - Full Width for 2 Services */}
          <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="card-apple p-8 lg:p-10 group"
              >
                <div className="space-y-6">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="text-white text-3xl lg:text-4xl" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl lg:text-3xl font-bold text-primary-900">{service.name}</h3>
                    <p className="text-primary-600 text-base lg:text-lg leading-relaxed">{service.description}</p>
                  </div>

                  <div className="pt-3">
                    <p className="text-3xl lg:text-4xl font-bold text-accent-500">{service.price}</p>
                    <p className="text-sm text-primary-500 mt-1">Fixed Package Price</p>
                  </div>

                  <ul className="space-y-3 text-base text-primary-600">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-accent-400 rounded-full flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-primary-200">
                    <div className="inline-flex items-center gap-2 text-primary-700 font-semibold text-sm group-hover:text-primary-900 transition-colors">
                      <span>View Details</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Addon Services */}
          <div className="mt-16 md:mt-20">
            <div className="text-center mb-8 md:mb-10 space-y-3 max-w-3xl mx-auto">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-accent-100 to-primary-100 rounded-full mb-2">
                <span className="text-sm font-bold text-primary-900">Addon Services</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-900 tracking-tight">
                Enhance Your Service
              </h2>
              <p className="text-base md:text-lg text-primary-600">
                Add these professional services to any package for just Rs. 1,000 each
              </p>
            </div>

            {/* Mobile: Horizontal Scroll */}
            <div className="lg:hidden -mx-4 sm:-mx-6">
              <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide px-4 sm:px-6">
                {[{"name": "HeadLight Restoration", "description": "Professional restoration to remove yellowing and cloudiness", "icon": "💡"}, {"name": "Trim Restoration", "description": "Restore faded plastic trims to their original black finish", "icon": "✨"}, {"name": "Fabric & Carpet Cleaning", "description": "Deep cleaning and stain removal for all fabric surfaces", "icon": "🧼"}] .map((addon, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-apple p-6 border-2 border-primary-100 flex-shrink-0 w-[280px] snap-center"
                  >
                    <div className="text-center space-y-4">
                      <div className="text-5xl mb-3">{addon.icon}</div>
                      <h3 className="text-xl font-bold text-primary-900">{addon.name}</h3>
                      <p className="text-sm text-primary-600 leading-relaxed">{addon.description}</p>
                      <div className="pt-3 border-t border-primary-200">
                        <p className="text-2xl font-bold text-accent-500">Rs. 1,000</p>
                        <p className="text-xs text-primary-500 mt-1">Add to any service</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-2 mt-4">
                {[1, 2, 3].map((index) => (
                  <div key={index} className="w-2 h-2 rounded-full bg-accent-400"></div>
                ))}
              </div>
            </div>

            {/* Desktop: Grid */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[{"name": "HeadLight Restoration", "description": "Professional restoration to remove yellowing and cloudiness", "icon": "💡"}, {"name": "Trim Restoration", "description": "Restore faded plastic trims to their original black finish", "icon": "✨"}, {"name": "Fabric & Carpet Cleaning", "description": "Deep cleaning and stain removal for all fabric surfaces", "icon": "🧼"}] .map((addon, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-apple p-6 border-2 border-primary-100 hover:border-accent-400 hover:shadow-apple-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-center space-y-4">
                    <div className="text-5xl mb-3">{addon.icon}</div>
                    <h3 className="text-xl font-bold text-primary-900">{addon.name}</h3>
                    <p className="text-sm text-primary-600 leading-relaxed">{addon.description}</p>
                    <div className="pt-3 border-t border-primary-200">
                      <p className="text-2xl font-bold text-accent-500">Rs. 1,000</p>
                      <p className="text-xs text-primary-500 mt-1">Add to any service</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-primary-600 mb-4">Add these services during booking via WhatsApp</p>
              <a
                href="https://wa.me/923211193183"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-6 py-3 rounded-xl font-bold shadow-apple-lg hover:shadow-apple-xl hover:scale-105 transition-all duration-300"
              >
                <FaWhatsapp className="text-xl" />
                <span>Book with Addons</span>
              </a>
            </div>
          </div>
        </div>
      </section>

>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
<<<<<<< HEAD
                {[{ "step": "1", "icon": FaPhone, "title": "Book Online", "description": "Choose your service and schedule a convenient time", "color": "from-primary-600 to-primary-700" }, { "step": "2", "icon": FaCalendar, "title": "Confirm Date", "description": "We'll confirm your booking via WhatsApp", "color": "from-accent-500 to-accent-600" }, { "step": "3", "icon": FaCar, "title": "We Come to You", "description": "Our team arrives at your location with all equipment", "color": "from-primary-700 to-primary-800" }, { "step": "4", "icon": FaStar, "title": "Enjoy Results", "description": "Drive away with a car that looks brand new", "color": "from-accent-600 to-accent-700" }].map((item, index) => (
=======
                {[{"step": "1", "icon": FaPhone, "title": "Book Online", "description": "Choose your service and schedule a convenient time", "color": "from-primary-600 to-primary-700"}, {"step": "2", "icon": FaCalendar, "title": "Confirm Date", "description": "We'll confirm your booking via WhatsApp", "color": "from-accent-500 to-accent-600"}, {"step": "3", "icon": FaCar, "title": "We Come to You", "description": "Our team arrives at your location with all equipment", "color": "from-primary-700 to-primary-800"}, {"step": "4", "icon": FaStar, "title": "Enjoy Results", "description": "Drive away with a car that looks brand new", "color": "from-accent-600 to-accent-700"}] .map((item, index) => (
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
<<<<<<< HEAD
                {[{ "step": "1", "icon": FaPhone, "title": "Book Online", "description": "Choose your service and schedule a convenient time", "color": "from-primary-600 to-primary-700" }, { "step": "2", "icon": FaCalendar, "title": "Confirm Date", "description": "We'll confirm your booking via WhatsApp", "color": "from-accent-500 to-accent-600" }, { "step": "3", "icon": FaCar, "title": "We Come to You", "description": "Our team arrives at your location with all equipment", "color": "from-primary-700 to-primary-800" }, { "step": "4", "icon": FaStar, "title": "Enjoy Results", "description": "Drive away with a car that looks brand new", "color": "from-accent-600 to-accent-700" }].map((item, index) => (
=======
                {[{"step": "1", "icon": FaPhone, "title": "Book Online", "description": "Choose your service and schedule a convenient time", "color": "from-primary-600 to-primary-700"}, {"step": "2", "icon": FaCalendar, "title": "Confirm Date", "description": "We'll confirm your booking via WhatsApp", "color": "from-accent-500 to-accent-600"}, {"step": "3", "icon": FaCar, "title": "We Come to You", "description": "Our team arrives at your location with all equipment", "color": "from-primary-700 to-primary-800"}, {"step": "4", "icon": FaStar, "title": "Enjoy Results", "description": "Drive away with a car that looks brand new", "color": "from-accent-600 to-accent-700"}] .map((item, index) => (
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
<<<<<<< HEAD
                          <path d="M10 0l10 10-10 10V0z" />
=======
                          <path d="M10 0l10 10-10 10V0z"/>
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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
                    "{testimonial.text}"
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
                  "{testimonial.text}"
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
              Mobile detailing service available across all major areas
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
<<<<<<< HEAD
            {["DHA Phase 1-9", "Gulberg", "Johar Town", "Model Town", "Bahria Town", "Cantt", "Garden Town", "Faisal Town", "Wapda Town", "Cavalry Ground"].map((area, index) => (
=======
            {["DHA Phase 1-9", "Gulberg", "Johar Town", "Model Town", "Bahria Town", "Cantt", "Garden Town", "Faisal Town", "Wapda Town", "Cavalry Ground"] .map((area, index) => (
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
              <div
                key={index}
                className="bg-white rounded-xl p-4 text-center border-2 border-primary-100 hover:border-primary-400 hover:shadow-apple transition-all duration-300"
              >
                <FaMapMarkerAlt className="text-primary-600 mx-auto mb-2 text-lg" />
                <p className="text-sm font-semibold text-primary-900">{area}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-primary-600 mb-4">Don't see your area? We cover many more locations!</p>
            <a
              href="https://wa.me/923211193183"
              className="inline-flex items-center gap-2 text-primary-900 font-semibold hover:text-primary-700 transition-colors"
            >
              <FaWhatsapp className="text-[#25D366]" />
              <span>Ask if we serve your area</span>
            </a>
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
<<<<<<< HEAD
            {[{ "question": "How long does a full car detailing take?", "answer": "A complete car detailing typically takes 2-3 hours depending on the vehicle's condition and size. We never rush to ensure the best results." }, { "question": "Do you come to my location?", "answer": "Yes! We offer mobile detailing services across all major areas of Lahore. We bring all equipment and products to your preferred location." }, { "question": "What payment methods do you accept?", "answer": "We accept cash, bank transfer, JazzCash, EasyPaisa, and all major credit/debit cards for your convenience." }, { "question": "Is the service guaranteed?", "answer": "Absolutely! We offer 100% satisfaction guarantee. If you're not happy with our work, we'll make it right or refund your money." }, { "question": "What products do you use?", "answer": "We use only premium, eco-friendly detailing products that are safe for your car's paint, interior, and the environment." }].map((faq, index) => (
=======
            {[{"question": "How long does a full car detailing take?", "answer": "A complete car detailing typically takes 2-3 hours depending on the vehicle's condition and size. We never rush to ensure the best results."}, {"question": "Do you come to my location?", "answer": "Yes! We offer mobile detailing services across all major areas of Lahore. We bring all equipment and products to your preferred location."}, {"question": "What payment methods do you accept?", "answer": "We accept cash, bank transfer, JazzCash, EasyPaisa, and all major credit/debit cards for your convenience."}, {"question": "Is the service guaranteed?", "answer": "Absolutely! We offer 100% satisfaction guarantee. If you're not happy with our work, we'll make it right or refund your money."}, {"question": "What products do you use?", "answer": "We use only premium, eco-friendly detailing products that are safe for your car's paint, interior, and the environment."}].map((faq, index) => (
>>>>>>> 08a66ec786eef830f38644482aa524ec5d706dad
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