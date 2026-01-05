import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { FaCheckCircle, FaClock, FaShieldAlt, FaStar, FaWhatsapp } from '@/lib/icons'

// Lazy load footer and CTA
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true, loading: () => null })
const CTASection = dynamic(() => import('@/components/CTASection'), { ssr: false, loading: () => null })

export const metadata: Metadata = {
    title: 'Ceramic Coating Service - Premium Protection - AutoGloss Lahore',
    description: 'Professional Ceramic Coating in Lahore. 9H hardness protection, hydrophobic surface, UV protection & 5+ years durability. Contact us for a quote!',
    keywords: 'ceramic coating lahore, car ceramic coating, paint protection lahore, 9H coating, hydrophobic coating',
}

export default function CeramicCoatingPage() {
    const features = [
        "9H Hardness Protection",
        "Hydrophobic Surface",
        "UV Ray Protection",
        "Chemical Resistance",
        "Enhanced Gloss Finish",
        "5+ Years Durability"
    ]

    const process = [
        {
            step: "1",
            title: "Paint Correction",
            desc: "Complete paint decontamination and correction to remove swirls, scratches, and imperfections"
        },
        {
            step: "2",
            title: "Surface Preparation",
            desc: "IPA wipe down and panel preparation to ensure optimal coating adhesion"
        },
        {
            step: "3",
            title: "Ceramic Application",
            desc: "Professional application of premium ceramic coating with multiple layers for maximum protection"
        }
    ]

    const benefits = [
        { title: "Self-Cleaning Effect", desc: "Dirt and debris slide off easily" },
        { title: "Scratch Resistance", desc: "9H hardness protects against minor scratches" },
        { title: "UV Protection", desc: "Prevents paint fading and oxidation" },
        { title: "Chemical Resistance", desc: "Protects against bird droppings, tree sap" },
        { title: "Long Lasting", desc: "5+ years of protection with proper care" },
        { title: "Enhanced Appearance", desc: "Deep gloss and mirror-like finish" }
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
                                <FaShieldAlt className="text-accent-600" />
                                <span className="text-accent-800 font-semibold text-sm">Premium Paint Protection</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight animate-fade-up duration-500">
                                Ceramic <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Coating</span>
                            </h1>

                            <p className="text-xl text-gray-600 leading-relaxed">
                                Ultimate paint protection with our professional ceramic coating service. Long-lasting shield against scratches, UV rays, and environmental damage.
                            </p>

                            <div className="flex flex-wrap gap-6 text-sm">
                                <div className="flex items-center space-x-2">
                                    <FaClock className="text-primary-600 text-xl" />
                                    <span className="font-semibold text-gray-700">1-2 Days Duration</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaShieldAlt className="text-primary-600 text-xl" />
                                    <span className="font-semibold text-gray-700">5+ Years Protection</span>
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
                                <p className="text-gray-500 mt-2">Price varies by vehicle size</p>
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
                        <h2 className="section-heading">What&apos;s Included in Ceramic Coating</h2>
                        <p className="text-xl text-gray-600">Complete protection package for your vehicle</p>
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
                        <h2 className="section-heading">Our Ceramic Coating Process</h2>
                        <p className="text-xl text-gray-600">Professional application for lasting results</p>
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
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Ceramic Coating?</h2>
                        <p className="text-xl text-primary-100">The ultimate protection for your vehicle</p>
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
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Protect Your Vehicle?</h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Contact us today for a personalized quote based on your vehicle type and condition.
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
