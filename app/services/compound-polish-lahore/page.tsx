import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp } from '@/lib/icons'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export const metadata: Metadata = {
    title: 'Compound Polish in Lahore at Home – Rs. 8,999 | AutoGloss',
    description: 'Car compound polish in Lahore at your doorstep — AutoGloss Premium Detail. Everything in Signature Detail plus 2-3 step compound polish, swirl removal, interior shampoo & plastic restoration. Rs. 8,999. Book now!',
    keywords: 'premium car detailing lahore, compound polish, swirl removal, interior shampoo, paint correction lahore',
    alternates: {
      canonical: 'https://autogloss.pk/services/compound-polish-lahore/',
    },
    openGraph: {
      title: 'Compound Polish in Lahore at Home – Rs. 8,999 | AutoGloss',
      description: 'Showroom finish at your doorstep. Compound polish, swirl removal, interior shampoo & plastic restoration. Rs. 8,999.',
      url: 'https://autogloss.pk/services/compound-polish-lahore/',
    },
}

export default function PremiumDetailPage() {
    const features = [
        "Everything in Signature Detail",
        "2–3 step compound polish",
        "Swirl removal (visible difference)",
        "Interior shampoo (seats + carpets)",
        "Plastic restoration",
        "Full paint decontamination"
    ]

    const process = [
        {
            step: "1",
            title: "Full Detail",
            desc: "Complete deep exterior wash, interior deep cleaning, engine bay cleaning — everything from Signature Detail"
        },
        {
            step: "2",
            title: "Paint Correction",
            desc: "2-3 step compound polish using Meguiar's & Soft99 products for visible swirl removal and paint depth restoration"
        },
        {
            step: "3",
            title: "Interior + Finishing",
            desc: "Interior shampoo for seats and carpets, plastic restoration, and final inspection for showroom-quality results"
        }
    ]

    return (
        <div className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org', '@type': 'Service', name: 'Premium Detail', description: 'Premium car detailing in Lahore. Everything in Signature Detail plus 2-3 step compound polish, swirl removal, interior shampoo & plastic restoration. Rs. 8,999.',
              provider: { '@type': 'LocalBusiness', name: 'AutoGloss', '@id': 'https://autogloss.pk/#business' },
              areaServed: { '@type': 'City', name: 'Lahore' },
              offers: { '@type': 'Offer', price: '8999', priceCurrency: 'PKR', availability: 'https://schema.org/InStock' },
            }) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org', '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://autogloss.pk' },
                { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://autogloss.pk/#services' },
                { '@type': 'ListItem', position: 3, name: 'Premium Detail', item: 'https://autogloss.pk/services/compound-polish-lahore/' },
              ]
            }) }} />
            <Navbar forceScrolled={true} />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-gradient-to-br from-purple-50 via-violet-50 to-gray-50">
                <div className="container-apple">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 animate-fade-up duration-500">
                            <div className="inline-flex items-center space-x-2 bg-purple-100 border border-purple-300 px-4 py-2 rounded-full">
                                <span className="text-purple-600 text-sm">🟣</span>
                                <span className="text-purple-800 font-semibold text-sm">Showroom Finish at Your Doorstep</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight animate-fade-up duration-500">
                                Premium <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">Detail</span>
                                <span className="block text-2xl md:text-3xl text-gray-600 font-semibold mt-3">Compound Polish in Lahore</span>
                            </h1>

                            <p className="text-xl text-gray-600 leading-relaxed">
                                This is where you see a real, visible difference. Multi-step compound polish removes swirls, interior shampoo refreshes every surface, and plastic restoration brings back that new-car feel.
                            </p>

                            <div className="flex flex-wrap gap-6 text-sm">
                                <div className="flex items-center space-x-2">
                                    <FaClock className="text-purple-600 text-xl" />
                                    <span className="font-semibold text-gray-700">3-4 Hours Duration</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaShieldAlt className="text-purple-600 text-xl" />
                                    <span className="font-semibold text-gray-700">100% Satisfaction Guaranteed</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <a href="https://wa.me/923211193183?text=Hi! I'd like to book the Premium Detail package (Rs. 8,999)" className="btn-primary text-center flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                                    <FaWhatsapp className="text-xl" />
                                    <span>Book on WhatsApp</span>
                                </a>
                                <a href="tel:+923211193183" className="btn-secondary text-center">
                                    Call: 0321-1193183
                                </a>
                            </div>
                        </div>

                        {/* Pricing Card */}
                        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border-4 border-purple-500 animate-fade-up duration-500">
                            <div className="text-center border-b border-gray-200 pb-6">
                                <p className="text-gray-600 mb-2">High-Value Package</p>
                                <p className="text-6xl font-bold text-purple-700">Rs. 8,999</p>
                                <p className="text-gray-500 mt-2">Showroom Finish at Your Doorstep</p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-lg text-gray-900">Package Includes:</h3>
                                <ul className="space-y-3">
                                    {features.map((feature, index) => (
                                        <li key={index} className="flex items-start space-x-3">
                                            <FaCheckCircle className="text-purple-600 text-lg flex-shrink-0 mt-1" />
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <a href="https://wa.me/923211193183?text=Hi! I'd like to book the Premium Detail package (Rs. 8,999)" className="block w-full text-center bg-gradient-to-r from-[#25D366] to-[#20BA59] text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                                <span className="flex items-center justify-center gap-2">
                                    <FaWhatsapp className="text-2xl" />
                                    Book This Package
                                </span>
                            </a>

                            <p className="text-center text-xs text-gray-500">
                                🛡️ Want long-term protection? See <Link href="/services/ceramic-coating" className="text-amber-600 font-bold hover:underline">Ceramic Protection (Rs. 14,999+)</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-white">
                <div className="container-apple">
                    <div className="text-center mb-16 animate-fade-up duration-500">
                        <h2 className="section-heading">Our Premium Detail Process</h2>
                        <p className="text-xl text-gray-600">Professional-grade system using Soft99, Meguiar&apos;s & Sonax</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
                        {process.map((item, index) => (
                            <div key={index} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border-2 border-purple-200">
                                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold shadow-lg">
                                    {item.step}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{item.title}</h3>
                                <p className="text-gray-600 text-center leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Premium */}
            <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white">
                <div className="container-apple">
                    <div className="text-center mb-16 animate-fade-up duration-500">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Premium Detail?</h2>
                        <p className="text-xl text-purple-100">Visible difference you can see and feel</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
                        {[
                            { title: "Compound Polish", desc: "Multi-step professional polish removes swirls, scratches, and oxidation" },
                            { title: "Interior Shampoo", desc: "Deep clean seats and carpets — removes stains and odors completely" },
                            { title: "Visible Difference", desc: "You'll see a clear before/after difference in paint depth and clarity" },
                            { title: "Plastic Restoration", desc: "Faded dashboard and door panels restored to original finish" },
                            { title: "World-Class Products", desc: "Soft99, Meguiar's & Sonax — imported professional-grade compounds" },
                            { title: "Doorstep Service", desc: "Full premium service at your home or office anywhere in Lahore" }
                        ].map((item, index) => (
                            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-purple-100">{item.desc}</p>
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
