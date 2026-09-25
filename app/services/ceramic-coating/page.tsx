import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp } from '@/lib/icons'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export const metadata: Metadata = {
    title: 'Ceramic Coating in Lahore – From Rs. 14,999 | AutoGloss',
    description: 'Ceramic coating in Lahore at your doorstep — AutoGloss Ceramic Protection. Full premium detailing, paint correction, 1-year ceramic coating, glass coating & hydrophobic finish. Rs. 14,999–18,999. 1-Year Shine Guarantee!',
    keywords: 'ceramic coating lahore, car ceramic coating, paint protection lahore, 1 year coating, hydrophobic coating, ceramic protection package',
    alternates: {
      canonical: 'https://autogloss.pk/services/ceramic-coating/',
    },
    openGraph: {
      title: 'Ceramic Coating in Lahore – From Rs. 14,999 | AutoGloss',
      description: 'Ultimate paint protection. Full detailing, paint correction, 1-year ceramic coating, glass coating & hydrophobic finish. Rs. 14,999–18,999.',
      url: 'https://autogloss.pk/services/ceramic-coating/',
    },
}

export default function CeramicProtectionPage() {
    const features = [
        "Full premium detailing",
        "Complete paint correction",
        "1-year ceramic coating",
        "Glass coating",
        "Hydrophobic finish",
        "Interior deep clean & restoration"
    ]

    const process = [
        {
            step: "1",
            title: "Full Premium Detailing",
            desc: "Complete deep wash, interior deep clean, engine bay detailing, and full decontamination — the best preparation for coating"
        },
        {
            step: "2",
            title: "Paint Correction",
            desc: "Multi-step compound polish to remove all swirls, scratches, and imperfections — creating a flawless surface for ceramic application"
        },
        {
            step: "3",
            title: "Ceramic + Glass Coating",
            desc: "Professional application of premium ceramic coating + glass coating for 1-year hydrophobic protection and mirror-like shine"
        }
    ]

    const benefits = [
        { title: "1-Year Shine Guarantee", desc: "We guarantee your coating lasts — or we redo it free" },
        { title: "Hydrophobic Surface", desc: "Water beads off instantly, dirt slides away easily" },
        { title: "Scratch Resistance", desc: "9H hardness coating protects against minor scratches" },
        { title: "UV Protection", desc: "Prevents paint fading and oxidation from sun damage" },
        { title: "Self-Cleaning Effect", desc: "Dirt and debris can't stick to the coated surface" },
        { title: "Premium Brand Value", desc: "Walk away knowing your car has the best protection available" }
    ]

    return (
        <div className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org', '@type': 'Service', name: 'Ceramic Protection Package', description: 'Premium ceramic coating in Lahore with 1-year guarantee. Full premium detailing, paint correction, ceramic coating, glass coating & hydrophobic finish. Rs. 14,999–18,999.',
              provider: { '@type': 'LocalBusiness', name: 'AutoGloss', '@id': 'https://autogloss.pk/#business' },
              areaServed: { '@type': 'City', name: 'Lahore' },
              offers: { '@type': 'AggregateOffer', lowPrice: '14999', highPrice: '18999', priceCurrency: 'PKR', availability: 'https://schema.org/InStock' },
            }) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org', '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://autogloss.pk' },
                { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://autogloss.pk/#services' },
                { '@type': 'ListItem', position: 3, name: 'Ceramic Protection', item: 'https://autogloss.pk/services/ceramic-coating/' },
              ]
            }) }} />
            <Navbar forceScrolled={true} />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-gray-50">
                <div className="container-apple">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 animate-fade-up duration-500">
                            <div className="inline-flex items-center space-x-2 bg-amber-100 border border-amber-300 px-4 py-2 rounded-full">
                                <FaShieldAlt className="text-amber-600" />
                                <span className="text-amber-800 font-semibold text-sm">1-Year Shine Guarantee</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight animate-fade-up duration-500">
                                Ceramic <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">Protection</span>
                                <span className="block text-2xl md:text-3xl text-gray-600 font-semibold mt-3">Ceramic Coating in Lahore</span>
                            </h1>

                            <p className="text-xl text-gray-600 leading-relaxed">
                                The ultimate authority package. Full premium detailing, complete paint correction, 1-year ceramic coating, glass coating, and hydrophobic finish. This is as good as it gets.
                            </p>

                            <div className="flex flex-wrap gap-6 text-sm">
                                <div className="flex items-center space-x-2">
                                    <FaClock className="text-amber-600 text-xl" />
                                    <span className="font-semibold text-gray-700">1-2 Days Duration</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaShieldAlt className="text-amber-600 text-xl" />
                                    <span className="font-semibold text-gray-700">1-Year Protection</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <a href="https://wa.me/923211193183?text=Hi! I'm interested in the Ceramic Protection Package (Rs. 14,999–18,999). Please share details." className="btn-primary text-center flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700">
                                    <FaWhatsapp className="text-xl" />
                                    <span>Get Quote on WhatsApp</span>
                                </a>
                                <a href="tel:+923211193183" className="btn-secondary text-center">
                                    Call: 0321-1193183
                                </a>
                            </div>
                        </div>

                        {/* Pricing Card */}
                        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border-4 border-amber-500 animate-fade-up duration-500 relative">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full text-white text-xs font-bold shadow-lg whitespace-nowrap">
                                🛡️ 1-YEAR GUARANTEE
                            </div>
                            <div className="text-center border-b border-gray-200 pb-6 pt-2">
                                <p className="text-gray-600 mb-2">Authority Package</p>
                                <p className="text-5xl font-bold text-amber-600">Rs. 14,999 – 18,999</p>
                                <p className="text-gray-500 mt-2">Depends on vehicle size & condition</p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-lg text-gray-900">Package Includes:</h3>
                                <ul className="space-y-3">
                                    {features.map((feature, index) => (
                                        <li key={index} className="flex items-start space-x-3">
                                            <FaCheckCircle className="text-amber-600 text-lg flex-shrink-0 mt-1" />
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                                <p className="text-amber-900 font-semibold text-sm text-center">
                                    🛡️ 1-Year Shine Guarantee — We guarantee your coating or redo it free
                                </p>
                            </div>

                            <a href="https://wa.me/923211193183?text=Hi! I'm interested in the Ceramic Protection Package. Please share details and pricing." className="block w-full text-center bg-gradient-to-r from-[#25D366] to-[#20BA59] text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                                <span className="flex items-center justify-center gap-2">
                                    <FaWhatsapp className="text-2xl" />
                                    Get Your Quote
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-white">
                <div className="container-apple">
                    <div className="text-center mb-16 animate-fade-up duration-500">
                        <h2 className="section-heading">Our Ceramic Protection Process</h2>
                        <p className="text-xl text-gray-600">Professional application using world-class products</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
                        {process.map((item, index) => (
                            <div key={index} className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border-2 border-amber-200">
                                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold shadow-lg">
                                    {item.step}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{item.title}</h3>
                                <p className="text-gray-600 text-center leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20 bg-gradient-to-br from-amber-600 to-amber-800 text-white">
                <div className="container-apple">
                    <div className="text-center mb-16 animate-fade-up duration-500">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Ceramic Protection?</h2>
                        <p className="text-xl text-amber-100">The ultimate protection for your vehicle</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
                        {benefits.map((item, index) => (
                            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-amber-100">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-white">
                <div className="container-apple text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Protect Your Vehicle for a Full Year?</h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Contact us today for a personalized quote. Price varies by vehicle type and condition (Rs. 14,999 – 18,999).
                    </p>
                    <a
                        href="https://wa.me/923211193183?text=Hi! I'm interested in the Ceramic Protection Package. Please share details."
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-[#25D366] to-[#20BA59] hover:from-[#20BA59] hover:to-[#1BA84E] text-white px-10 py-5 rounded-xl font-bold text-xl shadow-2xl hover:shadow-[0_20px_50px_rgba(37,211,102,0.4)] hover:scale-105 transition-all duration-300"
                    >
                        <FaWhatsapp className="text-3xl" />
                        <span>Get Your Quote Now</span>
                    </a>
                </div>
            </section>

            <CTASection />
            <Footer />
        </div>
    )
}
