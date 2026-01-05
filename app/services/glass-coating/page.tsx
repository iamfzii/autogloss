import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp, FaTint } from '@/lib/icons'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export const metadata: Metadata = {
    title: 'Glass Coating Service - Crystal Clear Visibility - AutoGloss Lahore',
    description: 'Professional Glass Coating in Lahore. Water repellent, anti-glare, scratch resistant coating for enhanced visibility. Contact us for a quote!',
    keywords: 'glass coating lahore, windshield coating, water repellent glass, rain repellent coating',
}

export default function GlassCoatingPage() {
    const features = [
        "Water Repellent Surface",
        "Anti-Glare Properties",
        "Scratch Resistant",
        "Enhanced Night Visibility",
        "Easy Cleaning",
        "Long Lasting Protection"
    ]

    const process = [
        {
            step: "1",
            title: "Glass Cleaning",
            desc: "Deep cleaning to remove all contaminants, water spots, and residue from glass surfaces"
        },
        {
            step: "2",
            title: "Surface Preparation",
            desc: "Glass polishing and preparation to ensure optimal coating adhesion"
        },
        {
            step: "3",
            title: "Coating Application",
            desc: "Professional application of premium glass coating for maximum water repellency"
        }
    ]

    const benefits = [
        { title: "Rain Repellent", desc: "Water beads off instantly for clear vision" },
        { title: "Safer Driving", desc: "Enhanced visibility in rain and at night" },
        { title: "Reduced Glare", desc: "Minimizes headlight glare from other vehicles" },
        { title: "Easy Maintenance", desc: "Dirt and bugs wash off easily" },
        { title: "Frost Protection", desc: "Ice and frost are easier to remove" },
        { title: "UV Protection", desc: "Protects interior from harmful UV rays" }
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
                                <FaTint className="text-accent-600" />
                                <span className="text-accent-800 font-semibold text-sm">Crystal Clear Protection</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight animate-fade-up duration-500">
                                Glass <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Coating</span>
                            </h1>

                            <p className="text-xl text-gray-600 leading-relaxed">
                                Premium glass coating for crystal clear visibility in all weather conditions. Water repellent technology that keeps your windshield clean and safe.
                            </p>

                            <div className="flex flex-wrap gap-6 text-sm">
                                <div className="flex items-center space-x-2">
                                    <FaClock className="text-primary-600 text-xl" />
                                    <span className="font-semibold text-gray-700">2-3 Hours Duration</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaShieldAlt className="text-primary-600 text-xl" />
                                    <span className="font-semibold text-gray-700">1+ Year Protection</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <a href="https://wa.me/923211193183" className="btn-primary text-center flex items-center justify-center space-x-2">
                                    <FaWhatsapp className="text-xl" />
                                    <span>Get a Quote</span>
                                </a>
                                <Link href="/contact" className="btn-secondary text-center">
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        {/* Pricing Card */}
                        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 border-4 border-primary-600 animate-fade-up duration-500">
                            <div className="text-center border-b border-gray-200 pb-6">
                                <p className="text-gray-600 mb-2">Premium Service</p>
                                <p className="text-4xl font-bold text-primary-700">Custom Quote</p>
                                <p className="text-gray-500 mt-2">Price varies by vehicle type</p>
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

                            <a href="https://wa.me/923211193183" className="block w-full text-center bg-gradient-to-r from-[#25D366] to-[#20BA59] text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                                <span className="flex items-center justify-center gap-2">
                                    <FaWhatsapp className="text-2xl" />
                                    Get Quote on WhatsApp
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* What's Included */}
            <section className="py-20 bg-white">
                <div className="container-apple">
                    <div className="text-center mb-16 animate-fade-up duration-500">
                        <h2 className="section-heading">What&apos;s Included in Glass Coating</h2>
                        <p className="text-xl text-gray-600">Complete glass protection package</p>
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

            {/* Process */}
            <section className="py-20 bg-gray-50">
                <div className="container-apple">
                    <div className="text-center mb-16 animate-fade-up duration-500">
                        <h2 className="section-heading">Our Glass Coating Process</h2>
                        <p className="text-xl text-gray-600">Professional application for lasting clarity</p>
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

            {/* Benefits */}
            <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
                <div className="container-apple">
                    <div className="text-center mb-16 animate-fade-up duration-500">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Glass Coating?</h2>
                        <p className="text-xl text-primary-100">Enhanced visibility and safer driving</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 animate-fade-up duration-500">
                        {benefits.map((item, index) => (
                            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-primary-100">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-white">
                <div className="container-apple text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready for Crystal Clear Visibility?</h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Contact us today for a personalized quote based on your vehicle type.
                    </p>
                    <a
                        href="https://wa.me/923211193183"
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
