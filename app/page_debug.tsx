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
import Portal from '@/components/Portal'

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
            features: ["Exterior Wash & Dry", "Interior Deep Clean", "Engine Bay Detailing", "Exterior Polish"],
            href: "/services/car-detailing"
        },
        {
            icon: FaTools,
            name: "3-Step Compound Polish",
            description: "Professional paint restoration system",
            price: "Rs. 3,500",
            features: ["Cutting", "Polishing", "Finishing", "Mirror Gloss"],
            href: "/services/general-service"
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
        }
    ]

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar />
            <LiveBookingNotification />
            <StructuredData type="localBusiness" />
            <StructuredData type="faq" />
            <div>Placeholder for content</div>
        </div>
    )
}
